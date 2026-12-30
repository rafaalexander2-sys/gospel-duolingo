@AGENTS.md

# Discypulo — Contexto do Projeto

App de gamificação bíblica estilo Duolingo. Stack: Next.js 16 (App Router, `"use client"`), React 19, Supabase (auth + banco), TypeScript. Todo o app vive em um único arquivo: `src/app/page.tsx` (~2000 linhas); efeitos e exercícios animados em `src/components/Efeitos.tsx`, caminho em `Caminho.tsx`, personagens em `PersonagemVivo.tsx`, ícones em `Icones.tsx`.

## Arquitetura resumida

- **Navegação**: estado `tela` (useState) com renderização condicional — não usa rotas do Next.js
- **Banco**: Supabase com RLS. Tabelas: `perfis`, `progresso`, `missoes_diarias`
- **Estado local**: chaves do localStorage sempre com o dono no fim (`gq_missoes_<id>`, `gq_chama_<id>`, `gq_pendentes_<id>`; visitante é `demo`). Etapas e recordes de conta vêm só do banco
- **Tema**: claro, fundo branco e cores chapadas, fonte Nunito (versículos em Lora). Não usar o verde nem o mascote do Duolingo, que são marca. Tokens no objeto `DS` no topo de `page.tsx` e nas variáveis de `globals.css` (manter os dois iguais)
- **Sons**: Web Audio API procedural em `src/lib/sounds.ts` (sem arquivos de áudio)
- **Pontuação**: Maná — nome de exibição do XP (variável interna continua `xp`). Nível: curva em `manaDoNivel` / `nivelDe` (`src/lib/avatar.ts`), nunca calcular à parte. Talentos = moeda. Lógica em `src/lib/gameEngine.ts`

## Telas disponíveis (`type Tela`)

`login`, `cadastro`, `criar_personagem`, `home` (o caminho das lições), `trilhas`, `jogo`, `resultado`, `sem_vidas`, `nova_senha`, `missoes`, `armadura`, `ranking`, `perfil`, `planos`, `admin`

## Emails admin

`rafaalexander2@gmail.com` e `santosaline2802@gmail.com` — têm acesso ao Painel Admin (reset de dados de beta testers).

---

## Histórico de atualizações

### [2026-05-17] Conclusão de missão + Ranking real + Painel Admin

**Missões diárias**
- Após registrar reflexão: tela animada de "Missão Concluída!" com XP, Talentos e versículo bíblico
- Botão "Ir para Início ✦" retorna ao home após conclusão

**Tela inicial (TelaHome)**
- Cartão "Missão de Hoje" com título do desafio do dia e atalho direto
- Badge vermelho (🔴) no ícone Missões da nav quando a missão do dia está pendente
- Barra de XP melhorada: mostra quantos XP faltam para o próximo nível
- Botão "⚙ Painel Admin" visível apenas para os emails admin

**Ranking**
- Substituído dado estático por query real no Supabase (`perfis` ordenado por XP)
- Mostra posição do usuário logado, streak (🔥) e total de jogadores

**Painel Admin** (`TelaAdmin`)
- Lista todos os beta testers com XP, Talentos, sequência e data de cadastro
- Reset individual (dois toques para confirmar) ou reset geral
- Badge "ADMIN" nos cards dos usuários administradores

**Infraestrutura**
- `gameEngine.ts`: adicionado `carregarRanking`, `carregarTodosPerfis`, `resetarPerfilAdmin`, `deletarProgressoAdmin`
- `supabase-admin-migration.sql`: políticas RLS para ranking público e operações admin — **já executado no Supabase**

---

### [2026-05-17] Monetização — Telas de Planos e Bloqueio por Vidas

**Telas novas**
- `TelaPlanos` — tela de planos (Grátis · Premium Mensal R$14,90 · Premium Anual R$89,90). Botão "Começar Premium" exibe aviso "Em breve" — pagamento ainda não integrado
- `TelaSemVidas` — bloqueio estilo Duolingo quando vidas chegam a 0 durante quiz; opções: esperar recarga, ir para TelaPlanos ou voltar ao mapa

**Home**
- Banner "Discípulo Premium" substituiu o SlotAnuncio (placeholder de anúncio) no home
- TelaPlanos acessível pelo banner e pela tela de vidas zeradas

**Preços atuais** (alterar diretamente no componente `TelaPlanos`):
- Mensal: R$ 14,90/mês
- Anual: R$ 89,90/ano (≈ R$ 7,49/mês)

**TODO**: Integrar gateway de pagamento (Stripe recomendado) e adicionar campo `premium` na tabela `perfis`

---

### [2026-05-17] XP renomeado para Maná

- Toda a interface agora exibe "Maná" no lugar de "XP" (ex: "+80 Maná", "faltam 120 Maná para o próximo nível")
- Variáveis internas no código continuam como `xp`, `xpGanho` etc — só o rótulo visual mudou
- Nome do app ainda a definir (candidatos: Elyon, Hagios, Kairos, Pneuma…)

---

### [2026-12-26] Pontos no banco, modo visitante e correções

- SQL em `supabase/`, na ordem: `00`, `00b`, `01-funcoes-do-jogo.sql` e `02-fechar-acesso.sql`. **Todos já executados no Supabase em 2026-12-26**
- Maná, Talentos, vidas, armadura e progresso são gravados só pelas funções do banco (`iniciar_sessao`, `perder_vida`, `concluir_etapa`, `concluir_missao`). Nunca atualizar `perfis` direto pelo app
- Trilha, capítulo ou missão nova exige atualizar as validações em `concluir_etapa` / `concluir_missao`
- Visitante (`ID_DEMO`) não grava no banco; progresso local em chaves `_demo`
- Vida é descontada na hora do erro; refazer etapa não reduz avanço; o ✕ do quiz sai sem concluir
- Datas de missão e sequência usam o fuso de São Paulo

---

### [2026-12-26] Avatares em camadas e novo visual

- Avatar montado em camadas SVG: desenhos em `src/lib/avatarPecas.ts` (gerado a partir dos SVGs da pasta de design, não editar à mão), opções e validação em `src/lib/avatar.ts`, desenho em `src/components/Avatar.tsx`
- O avatar veste as peças da armadura conquistadas. Nível 20 ganha o escudo, nível 30 a armadura completa, nível 40 a versão dourada
- Coluna `avatar` (jsonb) em `perfis`, criada em `01-funcoes-do-jogo.sql`. Sempre ler com `avatarDoPerfil`, que só aceita ids conhecidos. Visitante guarda em `gq_avatar_demo`
- `personagem_tipo` e `personagem_cor` ficaram só para dar um avatar inicial a contas antigas
- Imagens: `public/personagens` (bíblicos), `public/companheiros`, `public/icones` (Maná, Talentos e peças da armadura)
- Personagem de cada capítulo no mapa: `PERSONAGEM_DO_CAPITULO` em `page.tsx`; sem entrada, aparece o emoji do capítulo

---

### [2026-12-26] Quiz repetido e etapas na conta

- Primeira vez paga o valor cheio. Repetir paga só o que melhorou em relação ao recorde, no mínimo 10 de Maná. A regra existe em dois lugares que precisam ficar iguais: `ganhoDoQuiz` (`gameEngine.ts`) e `concluir_etapa` (banco)
- Recordes por etapa na tabela `etapas_concluidas`. Capítulo sem etapas usa etapa 0. Visitante usa `gq_recordes_demo`
- SQL: `03-quiz-repetido.sql` e `04-desligar-funcao-antiga.sql`, já executados no Supabase em 2026-12-26

---

### [2026-12-30] Lições curtas, animação e trilha Heróis da Fé

- Conteúdo entra só por `src/data/index.ts` (`TRILHAS`): divide capítulos de 15 perguntas em 3 etapas de 5, embaralha as alternativas a cada partida e transforma parte dos versículos de completar em montar com blocos
- Trilha `HEROIS` (capítulos 201 a 208) em `herois-da-fe.ts`. Falas antes de cada etapa em `historias.ts`
- Exercícios novos: `montar_versiculo` e `combinar_pares` (até 2 erros)
- Avatar com `humor` (calmo, feliz, triste) respira, pisca e reage; sem a propriedade fica parado. Animações no fim de `globals.css`, desligadas com `prefers-reduced-motion`
- Resultado em passos: pontos, nível novo, peça da armadura, chama (uma vez por dia)
- Volume e efeitos (bloco `Volume e efeitos` em `globals.css`): botões que afundam, reflexo nos nós do mapa, sombra do avatar (`.palco`), olhos de acerto e erro, faíscas (`Estouro`), estrelas e raios no resultado
- SQL: `05-licoes-curtas.sql`. Executado no Supabase em 2026-12-30
- Revisão do conteúdo: linha protestante (66 livros, Bíblia como base; o que é só tradição sai ou é dito como tradição; sem tomar lado onde as igrejas divergem). `ROTEIRO` em `src/data/index.ts` define a ordem das perguntas por etapa, do fácil ao difícil e na ordem da história. As posições são as do arquivo de dados: não inserir pergunta no meio de um capítulo sem ajustar o `ROTEIRO`
- Tela Premium avisa que a assinatura não está aberta. Nenhum benefício Premium existe no código
- Textos do app sem travessão

---

### [2026-12-30] Tema claro e caminho das lições

- `home` é o caminho (`Caminho.tsx`): todos os capítulos da trilha em seções coloridas, cada bola é uma etapa, troféu no fim. As telas `mapa` e `etapas` não existem mais. A trilha escolhida fica em `gq_trilha`
- Tela `perfil`: avatar, nível, estatísticas, música, Premium, admin e sair. O menu tem Início, Missões, Armadura, Ranking e Perfil
- `PersonagemVivo` separa cada SVG de `public/personagens` em peças (cópia em `src/lib/personagensSvg.ts`) e aceita os gestos calmo, acena, fala, feliz e triste. Animações no bloco `Personagens vivos` de `globals.css`
- Na lição o personagem pergunta em um balão e reage. Em `quem_disse` e `personagem_misterio` quem pergunta é o avatar da pessoa, para não entregar a resposta
- As peças da armadura não dão vantagem no jogo; os textos que prometiam bônus saíram da tela

---

### [2026-12-30] Correções da revisão geral

- Salvamento: `src/lib/pendencias.ts`. Toda etapa e missão de conta entra primeiro na fila do aparelho e só sai quando o banco confirma. `sincronizar` (em `Jogo`) envia ao concluir, ao abrir, quando a internet volta e quando a pessoa volta para o app
- `perfilRef` guarda o perfil mais novo para funções que esperam a rede. Trocar o perfil sempre por `trocarPerfil`
- Abertura: `TelaAbrindo` mostra carregando e, em falha, `Tentar de novo`. Quem tem conta nunca cai como visitante por causa de internet ruim
- Conta nova recebe o progresso e o avatar do visitante. `conferirDia` chama `iniciar_sessao` de novo quando o dia vira com o app aberto
- Botão voltar do celular: `popstate` em `Jogo`, com uma entrada de histórico fora do início. Tela nova que não volta para o início entra em `TELA_ANTERIOR`
- Conteúdo: `fato_fake` e `verdade_mito` têm de 40 a 55% de falsas, `qual_numero` espalha a certa pelas 4 posições e a certa não pode ser a mais longa por hábito. Manter isso em conteúdo novo. `aceitas` lista outras ordens de palavras válidas em versículos de montar
- A fila só envia se quem está logado for o dono dela. `abrindoAgora` numera as aberturas: depois de cada espera, a mais velha desiste. Espera de rede na tela sempre com `comLimite`
- `useIgnorarToqueDuplo` segura os primeiros 400 ms depois do fim da lição e entre os passos do resultado (robô de teste precisa esperar isso)
- Diário anterior a esta versão (`gq_missoes`) só vai para a conta que já estava aberta no aparelho (`gq_missoes_dono`)
- SQL: `06-ranking-chama.sql` (`carregar_ranking`, só para quem tem conta, zera a chama de quem parou). Executado no Supabase em 2026-12-30

---

### [2026-12-30] Temas para escolher

- `TRILHAS` tem dois grupos: `base` (VT, NT, JESUS, em ordem) e `tema` (HEROIS, DOZE, DAVI, JONAS, LIVROS, APOC, com todos os capítulos abertos). Quem começa cai direto no Velho Testamento, sem pergunta. A barra `.barra-tema` no início leva para a tela `trilhas`
- Conteúdo em `src/data/temas/`, 28 capítulos e 420 perguntas, escrito com `src/data/atalhos.ts`. Capítulo de tema traz `nomes` e `falas` nele mesmo e id acima de 300. O personagem do capítulo é o da primeira pergunta
- Nos temas a lacuna continua lacuna; quem escreve decide o que é de montar e põe em `aceitas` as outras ordens válidas
- Conferido com o texto da Almeida. Apocalipse cobra só o que está escrito e as ligações com o Antigo Testamento, sem tomar lado sobre milênio, besta ou arrebatamento
- Personagens novos: `joao`, `andre`, `mateus`, `tome` e `profeta`
- SQL: `07-temas.sql`. Executado no Supabase em 2026-12-30

---

### [2026-12-30] Tema Noé

- Trilha `NOE` (801 e 802) em `src/data/temas/noe.ts`, 30 perguntas que não repetem o capítulo O Dilúvio
- Na tela de escolha, quando a quantidade de temas é ímpar, o último cartão ocupa a linha toda
- SQL: `08-tema-noe.sql`. **Ainda não executado no Supabase. Executar antes de publicar**


## Pendências / próximos passos conhecidos

- Bônus das peças da armadura no jogo: não implementados
- Para `Esqueci minha senha`, o endereço do site precisa estar em Authentication, URL Configuration, no Supabase
- O texto das reflexões fica só no localStorage (a conclusão da missão do dia já vai para o Supabase)
