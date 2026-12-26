-- PARTE 3: quiz repetido paga pouco e as etapas ficam salvas na conta.
-- Só acrescenta. Aplicar ANTES de publicar o código que usa concluir_etapa. Depois do deploy, aplicar a parte 4.

-- Melhor resultado de cada etapa. Capítulo sem etapas usa etapa 0.
create table if not exists public.etapas_concluidas (
  user_id     uuid not null references public.perfis(id) on delete cascade,
  trilha      text not null,
  capitulo_id text not null,
  etapa       integer not null,
  acertos     integer not null,
  primary key (user_id, trilha, capitulo_id, etapa)
);
alter table public.etapas_concluidas enable row level security;
drop policy if exists "etapas_ler_proprias" on public.etapas_concluidas;
create policy "etapas_ler_proprias" on public.etapas_concluidas for select to authenticated
  using ((select auth.uid()) = user_id);
revoke all on public.etapas_concluidas from anon, authenticated;
grant select on public.etapas_concluidas to authenticated;

-- Capítulos já concluídos antes desta mudança contam como feitos
insert into public.etapas_concluidas (user_id, trilha, capitulo_id, etapa, acertos)
select g.user_id, g.trilha, g.capitulo_id, e, least(g.pontuacao, case when n = 5 then 5 else 15 end)
from public.progresso g
cross join lateral (select case when g.trilha = 'VT' and g.capitulo_id in ('1', '2') then 5 else 1 end as n) c
cross join lateral generate_series(0, n - 1) e
where g.completo
on conflict do nothing;

-- Conclui uma etapa (ou o capítulo inteiro, na etapa 0).
-- Primeira vez: 10 por acerto, mais 50 se perfeito. Repetição: o que melhorou em relação ao recorde, no mínimo 10.
-- Ao mudar o número de capítulos, etapas ou perguntas em src/data, atualizar a validação.
create or replace function public.concluir_etapa(p_trilha text, p_capitulo integer, p_etapa integer, p_acertos integer)
returns public.perfis language plpgsql security definer set search_path = '' as $$
declare
  p public.perfis; a jsonb; v_etapas integer := 1; v_total integer := 15; v_melhor integer;
  v_xp integer; v_talentos integer;
  n_vt integer; n_nt integer; n_jesus integer;
  calcados boolean; cinto boolean; escudo boolean; espada boolean; capacete boolean;
begin
  if (p_trilha = 'VT' and p_capitulo between 1 and 9
      or p_trilha = 'NT' and p_capitulo between 10 and 18
      or p_trilha = 'JESUS' and p_capitulo between 100 and 106) is not true then
    raise exception 'capitulo invalido';
  end if;
  if p_trilha = 'VT' and p_capitulo in (1, 2) then v_etapas := 5; v_total := 5; end if;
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

  select count(*) filter (where trilha = 'VT'), count(*) filter (where trilha = 'NT'), count(*) filter (where trilha = 'JESUS')
    into n_vt, n_nt, n_jesus from public.progresso where user_id = p.id and completo;

  a := coalesce(p.armadura, '{}'::jsonb);
  calcados := coalesce((a->>'calcados')::boolean, false) or n_vt + n_nt + n_jesus >= 1;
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

create or replace function public.admin_resetar_perfil(p_id uuid)
returns void language plpgsql security definer set search_path = '' as $$
begin
  if public.is_admin() is not true then raise exception 'acesso negado'; end if;
  delete from public.progresso where user_id = p_id;
  delete from public.etapas_concluidas where user_id = p_id;
  delete from public.missoes_diarias where user_id = p_id;
  update public.perfis set xp = 0, talentos = 50, sequencia = 0, sequencia_max = 0, sequencia_ultimo_dia = null,
    vidas = 5, vidas_ultima_recarga = now(), armadura = '{}'::jsonb where id = p_id;
end;
$$;

revoke execute on function public.concluir_etapa(text, integer, integer, integer) from public, anon, authenticated;
grant execute on function public.concluir_etapa(text, integer, integer, integer) to authenticated;
