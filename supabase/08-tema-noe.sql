-- PARTE 8: tema Noé, 2 capítulos de 3 etapas com 5 perguntas.
-- Aplicar ANTES de publicar o app com o tema: sem isto o banco recusa as lições novas.
-- Só amplia a lista de capítulos aceitos. Não altera pontos, contas nem progresso. Pode rodar mais de uma vez.
begin;

alter table public.progresso drop constraint if exists progresso_trilha_check;
alter table public.progresso add constraint progresso_trilha_check
  check (trilha in ('VT', 'NT', 'JESUS', 'HEROIS', 'DOZE', 'DAVI', 'JONAS', 'LIVROS', 'APOC', 'NOE'));

-- Primeira vez: 10 por acerto, mais 50 se perfeito. Repetição: o que melhorou em relação ao recorde, no mínimo 10.
-- Ao mudar o número de capítulos, etapas ou perguntas em src/data, atualizar a validação.
create or replace function public.concluir_etapa(p_trilha text, p_capitulo integer, p_etapa integer, p_acertos integer)
returns public.perfis language plpgsql security definer set search_path = '' as $$
declare
  p public.perfis; a jsonb; v_etapas integer := 3; v_total integer := 5; v_melhor integer;
  v_xp integer; v_talentos integer;
  n_vt integer; n_nt integer; n_jesus integer; n_todas integer;
  calcados boolean; cinto boolean; escudo boolean; espada boolean; capacete boolean;
begin
  if (p_trilha = 'VT' and p_capitulo between 1 and 9
      or p_trilha = 'NT' and p_capitulo between 10 and 18
      or p_trilha = 'JESUS' and p_capitulo between 100 and 106
      or p_trilha = 'HEROIS' and p_capitulo between 201 and 208
      or p_trilha = 'DOZE' and p_capitulo between 301 and 305
      or p_trilha = 'DAVI' and p_capitulo between 401 and 405
      or p_trilha = 'JONAS' and p_capitulo between 501 and 502
      or p_trilha = 'LIVROS' and p_capitulo between 601 and 608
      or p_trilha = 'APOC' and p_capitulo between 701 and 708
      or p_trilha = 'NOE' and p_capitulo between 801 and 802) is not true then
    raise exception 'capitulo invalido';
  end if;
  if p_trilha = 'VT' and p_capitulo in (1, 2) then v_etapas := 5; end if;
  if (p_etapa between 0 and v_etapas - 1 and p_acertos between 0 and v_total) is not true then
    raise exception 'pontuacao invalida';
  end if;

  p := public.meu_perfil_travado();
  select e.acertos into v_melhor from public.etapas_concluidas e
    where e.user_id = p.id and e.trilha = p_trilha and e.capitulo_id = p_capitulo::text and e.etapa = p_etapa;

  v_xp := p_acertos * 10 + case when p_acertos = v_total then 50 else 0 end;
  v_talentos := p_acertos * 2 + case when p_acertos = v_total then 30 else 0 end;
  if v_melhor is not null then
    v_xp := greatest(v_xp - (v_melhor * 10 + case when v_melhor = v_total then 50 else 0 end), least(v_xp, 10));
    v_talentos := greatest(v_talentos - (v_melhor * 2 + case when v_melhor = v_total then 30 else 0 end), 0);
  end if;

  insert into public.etapas_concluidas as e (user_id, trilha, capitulo_id, etapa, acertos)
    values (p.id, p_trilha, p_capitulo::text, p_etapa, p_acertos)
    on conflict (user_id, trilha, capitulo_id, etapa) do update set acertos = greatest(e.acertos, excluded.acertos);

  if p_etapa = v_etapas - 1 then
    insert into public.progresso as g (user_id, trilha, capitulo_id, pontuacao, completo, tentativas)
    values (p.id, p_trilha, p_capitulo::text, p_acertos, true, 1)
    on conflict (user_id, trilha, capitulo_id) do update set
      pontuacao = greatest(g.pontuacao, excluded.pontuacao),
      completo = true, tentativas = g.tentativas + 1, atualizado_em = now();
  end if;

  select count(*) filter (where trilha = 'VT'), count(*) filter (where trilha = 'NT'), count(*) filter (where trilha = 'JESUS'), count(*)
    into n_vt, n_nt, n_jesus, n_todas from public.progresso where user_id = p.id and completo;

  a := coalesce(p.armadura, '{}'::jsonb);
  calcados := coalesce((a->>'calcados')::boolean, false) or n_todas >= 1;
  cinto    := coalesce((a->>'cinto')::boolean, false) or p.sequencia_max >= 7;
  escudo   := coalesce((a->>'escudo')::boolean, false) or n_vt >= 9;
  espada   := coalesce((a->>'espada')::boolean, false) or n_nt >= 9;
  capacete := coalesce((a->>'capacete')::boolean, false) or n_jesus >= 7;

  update public.perfis set
    xp = xp + v_xp,
    talentos = talentos + v_talentos,
    armadura = jsonb_build_object('calcados', calcados, 'cinto', cinto, 'escudo', escudo, 'espada', espada, 'capacete', capacete,
      'couraca', coalesce((a->>'couraca')::boolean, false) or (calcados and cinto and escudo and espada and capacete))
  where id = p.id returning * into p;
  return p;
end;
$$;

commit;
