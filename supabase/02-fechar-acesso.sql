-- PARTE 2: fecha o acesso direto às tabelas.
-- Aplicar SÓ DEPOIS que o código novo estiver no ar. O app antigo para de funcionar com isto.

drop policy if exists "perfil_proprio" on public.perfis;
drop policy if exists "perfis_admin_update" on public.perfis;
drop policy if exists "perfis_editar_proprio" on public.perfis;
create policy "perfis_editar_proprio" on public.perfis for update to authenticated
  using ((select auth.uid()) = id) with check ((select auth.uid()) = id);

drop policy if exists "progresso_proprio" on public.progresso;
drop policy if exists "progresso_admin_delete" on public.progresso;
drop policy if exists "progresso_ler_proprio" on public.progresso;
create policy "progresso_ler_proprio" on public.progresso for select to authenticated
  using ((select auth.uid()) = user_id);

drop policy if exists "missoes_proprias" on public.missoes_diarias;
drop policy if exists "missoes_ler_proprias" on public.missoes_diarias;
create policy "missoes_ler_proprias" on public.missoes_diarias for select to authenticated
  using ((select auth.uid()) = user_id);

revoke all on public.perfis, public.progresso, public.missoes_diarias from anon, authenticated;
-- Tudo que o ranking usa. O email fica de fora.
grant select (id, nome, xp, talentos, sequencia, personagem_tipo, personagem_cor) on public.perfis to authenticated;
-- O jogador só edita a própria aparência.
grant update (personagem_tipo, personagem_cor) on public.perfis to authenticated;
grant select on public.progresso, public.missoes_diarias to authenticated;

alter function public.is_admin() set search_path = '';
alter function public.handle_new_user() set search_path = 'public';
revoke execute on function public.is_admin(), public.handle_new_user() from public, anon, authenticated;
