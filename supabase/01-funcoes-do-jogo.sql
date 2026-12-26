-- PARTE 1: funções do jogo. Só acrescenta, não quebra o app antigo.
-- Aplicar ANTES de publicar o código novo. Depois do deploy, aplicar a parte 2.
-- Os pontos passam a ser calculados aqui, e não mais no aparelho do jogador.

-- Aparência do avatar (pele, cabelo, roupa, detalhes, companheiro). Só guarda ids; o app valida ao desenhar.
alter table public.perfis add column if not exists avatar jsonb;
alter table public.perfis drop constraint if exists perfis_avatar_valido;
alter table public.perfis add constraint perfis_avatar_valido
  check (avatar is null or (jsonb_typeof(avatar) = 'object' and length(avatar::text) <= 1000));

create or replace function public.hoje_brasil()
returns date language sql stable set search_path = '' as $$
  select (now() at time zone 'America/Sao_Paulo')::date;
$$;

-- Devolve o perfil do usuário logado, travado para escrita. Cria se não existir.
create or replace function public.meu_perfil_travado()
returns public.perfis language plpgsql security definer set search_path = '' as $$
declare p public.perfis;
begin
  if auth.uid() is null then raise exception 'nao autenticado'; end if;
  insert into public.perfis (id, nome, email)
    select u.id, coalesce(u.raw_user_meta_data->>'nome', split_part(u.email, '@', 1), 'Peregrino'), coalesce(u.email, '')
    from auth.users u where u.id = auth.uid()
    on conflict (id) do nothing;
  select * into p from public.perfis where id = auth.uid() for update;
  if p.id is null then raise exception 'perfil nao encontrado'; end if;
  return p;
end;
$$;

-- Abre a sessão: bônus diário (1x por dia) e sequência.
create or replace function public.iniciar_sessao()
returns public.perfis language plpgsql security definer set search_path = '' as $$
declare p public.perfis; v_hoje date := public.hoje_brasil(); v_seq integer;
begin
  p := public.meu_perfil_travado();
  if p.sequencia_ultimo_dia is null or p.sequencia_ultimo_dia < v_hoje then
    v_seq := case when p.sequencia_ultimo_dia = v_hoje - 1 then p.sequencia + 1 else 1 end;
    update public.perfis set
      talentos = talentos + 10,
      sequencia = v_seq,
      sequencia_max = greatest(sequencia_max, v_seq),
      sequencia_ultimo_dia = v_hoje
    where id = p.id returning * into p;
  end if;
  return p;
end;
$$;

-- Desconta uma vida na hora do erro, já somando as recargas (1 a cada 30 min).
create or replace function public.perder_vida()
returns public.perfis language plpgsql security definer set search_path = '' as $$
declare p public.perfis; v_recargas integer; v_atual integer;
begin
  p := public.meu_perfil_travado();
  v_recargas := greatest(0, floor(extract(epoch from now() - p.vidas_ultima_recarga) / 1800))::integer;
  v_atual := least(5, p.vidas + v_recargas);
  update public.perfis set
    vidas = greatest(0, v_atual - 1),
    vidas_ultima_recarga = case when v_atual >= 5 then now()
      else p.vidas_ultima_recarga + v_recargas * interval '30 minutes' end
  where id = p.id returning * into p;
  return p;
end;
$$;

-- Conclui um quiz ou etapa. Ao criar trilhas novas, atualizar a validação de capítulo.
create or replace function public.concluir_quiz(
  p_trilha text, p_capitulo integer, p_acertos integer, p_total integer, p_completo boolean)
returns public.perfis language plpgsql security definer set search_path = '' as $$
declare
  p public.perfis; v_perfeito boolean; a jsonb;
  n_vt integer; n_nt integer; n_jesus integer;
  calcados boolean; cinto boolean; escudo boolean; espada boolean; capacete boolean;
begin
  if (p_trilha = 'VT' and p_capitulo between 1 and 9
      or p_trilha = 'NT' and p_capitulo between 10 and 18
      or p_trilha = 'JESUS' and p_capitulo between 100 and 106) is not true then
    raise exception 'capitulo invalido';
  end if;
  if (p_total between 1 and 25 and p_acertos between 0 and p_total) is not true then
    raise exception 'pontuacao invalida';
  end if;

  p := public.meu_perfil_travado();
  v_perfeito := p_acertos = p_total;

  if p_completo then
    insert into public.progresso as g (user_id, trilha, capitulo_id, pontuacao, completo, tentativas)
    values (p.id, p_trilha, p_capitulo::text, p_acertos, true, 1)
    on conflict (user_id, trilha, capitulo_id) do update set
      pontuacao = greatest(g.pontuacao, excluded.pontuacao),
      completo = true, tentativas = g.tentativas + 1, atualizado_em = now();
  end if;

  select count(*) filter (where trilha = 'VT'), count(*) filter (where trilha = 'NT'), count(*) filter (where trilha = 'JESUS')
    into n_vt, n_nt, n_jesus from public.progresso where user_id = p.id and completo;

  a := coalesce(p.armadura, '{}'::jsonb);
  calcados := coalesce((a->>'calcados')::boolean, false) or n_vt + n_nt + n_jesus >= 1;
  cinto    := coalesce((a->>'cinto')::boolean, false) or p.sequencia_max >= 7;
  escudo   := coalesce((a->>'escudo')::boolean, false) or n_vt >= 9;
  espada   := coalesce((a->>'espada')::boolean, false) or n_nt >= 9;
  capacete := coalesce((a->>'capacete')::boolean, false) or n_jesus >= 7;

  update public.perfis set
    xp = xp + p_acertos * 10 + case when v_perfeito then 50 else 0 end,
    talentos = talentos + p_acertos * 2 + case when v_perfeito then 30 else 0 end,
    armadura = jsonb_build_object('calcados', calcados, 'cinto', cinto, 'escudo', escudo, 'espada', espada, 'capacete', capacete,
      'couraca', coalesce((a->>'couraca')::boolean, false) or (calcados and cinto and escudo and espada and capacete))
  where id = p.id returning * into p;
  return p;
end;
$$;

-- Conclui a missão do dia. Só a primeira do dia vale pontos.
create or replace function public.concluir_missao(p_missao text)
returns public.perfis language plpgsql security definer set search_path = '' as $$
declare p public.perfis; v_xp integer; v_talentos integer; v_hoje date := public.hoje_brasil();
begin
  select m.xp, m.talentos into v_xp, v_talentos from (values
    ('m1',80,15),
    ('m2',70,12),
    ('m3',60,10),
    ('m4',90,20),
    ('m5',100,20),
    ('m6',120,25),
    ('m7',60,10),
    ('m8',100,20),
    ('m9',80,15),
    ('m10',90,18),
    ('m11',70,12),
    ('m12',110,22),
    ('m13',90,18),
    ('m14',60,10),
    ('m15',80,15),
    ('m16',65,10),
    ('m17',50,8),
    ('m18',120,25),
    ('m19',55,8),
    ('m20',75,12),
    ('m21',100,20),
    ('m22',65,10),
    ('m23',85,15),
    ('m24',70,12),
    ('m25',60,10),
    ('m26',90,18),
    ('m27',100,20),
    ('m28',70,12)
  ) as m(id, xp, talentos) where m.id = p_missao;
  if v_xp is null then raise exception 'missao invalida'; end if;

  p := public.meu_perfil_travado();
  if exists (select 1 from public.missoes_diarias where user_id = p.id and data = v_hoje and completa) then
    return p;
  end if;
  insert into public.missoes_diarias as d (user_id, data, missao_id, completa) values (p.id, v_hoje, p_missao, true)
    on conflict (user_id, data, missao_id) do update set completa = true;
  update public.perfis set xp = xp + v_xp, talentos = talentos + v_talentos where id = p.id returning * into p;
  return p;
end;
$$;

create or replace function public.admin_listar_perfis()
returns setof public.perfis language plpgsql security definer set search_path = '' as $$
begin
  if public.is_admin() is not true then raise exception 'acesso negado'; end if;
  return query select * from public.perfis order by criado_em desc;
end;
$$;

create or replace function public.admin_resetar_perfil(p_id uuid)
returns void language plpgsql security definer set search_path = '' as $$
begin
  if public.is_admin() is not true then raise exception 'acesso negado'; end if;
  delete from public.progresso where user_id = p_id;
  delete from public.missoes_diarias where user_id = p_id;
  update public.perfis set xp = 0, talentos = 50, sequencia = 0, sequencia_max = 0, sequencia_ultimo_dia = null,
    vidas = 5, vidas_ultima_recarga = now(), armadura = '{}'::jsonb where id = p_id;
end;
$$;

-- Ninguém sem login chama as funções; a auxiliar não é chamada por ninguém de fora.
revoke execute on function public.hoje_brasil(), public.meu_perfil_travado(), public.iniciar_sessao(), public.perder_vida(),
  public.concluir_quiz(text, integer, integer, integer, boolean), public.concluir_missao(text),
  public.admin_listar_perfis(), public.admin_resetar_perfil(uuid) from public, anon, authenticated;
grant execute on function public.iniciar_sessao(), public.perder_vida(),
  public.concluir_quiz(text, integer, integer, integer, boolean), public.concluir_missao(text),
  public.admin_listar_perfis(), public.admin_resetar_perfil(uuid) to authenticated;
