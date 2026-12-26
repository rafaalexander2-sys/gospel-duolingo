-- PARTE 4: desliga a função antiga, que ainda pagava o valor cheio em toda repetição.
-- Aplicar SÓ DEPOIS que o código com concluir_etapa estiver no ar.
revoke execute on function public.concluir_quiz(text, integer, integer, integer, boolean) from public, anon, authenticated;
