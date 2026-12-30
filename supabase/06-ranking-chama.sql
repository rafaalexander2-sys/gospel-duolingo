-- Ranking: a chama só aparece para quem jogou hoje ou ontem.
-- O app já funciona sem este arquivo; com ele, quem parou de jogar deixa de mostrar dias seguidos.
-- A data do último dia jogado não sai do banco, só o número já calculado.

create or replace function public.carregar_ranking(p_limite integer default 50)
returns table (id uuid, nome text, xp integer, talentos integer, sequencia integer, personagem_tipo text, personagem_cor text, avatar jsonb)
language sql stable security definer set search_path = '' as $$
  select p.id, p.nome::text, p.xp, p.talentos,
    case when p.sequencia_ultimo_dia >= public.hoje_brasil() - 1 then p.sequencia else 0 end,
    p.personagem_tipo::text, p.personagem_cor::text, p.avatar
  from public.perfis p
  order by p.xp desc, p.criado_em
  limit least(greatest(coalesce(p_limite, 50), 1), 100);
$$;

revoke all on function public.carregar_ranking(integer) from public, anon, authenticated;
grant execute on function public.carregar_ranking(integer) to authenticated;
