import type { Capitulo } from "@/types";
import { fato, mito, escolha, onde, quem, numero, misterio, lacuna, montar, pares, ordem, capitulo } from "../atalhos";

export const apocalipseB: Capitulo[] = [
  capitulo(705, "O dragão e as bestas", "O conflito por trás da história", "🐉", ["Apocalipse", "Daniel", "Joel"], [
    [
      numero("joao", "A mulher que João viu no céu tinha uma coroa de quantas estrelas?", ["3 estrelas", "7 estrelas", "10 estrelas", "12 estrelas"], 3, "Apocalipse 12:1. Ela estava vestida do sol. O número doze volta no fim do livro, nas portas e nos fundamentos da cidade santa."),
      fato("joao", "O dragão conseguiu devorar o filho da mulher assim que ele nasceu.", false, "Apocalipse 12:4 e 5. O filho foi levado para Deus e para o seu trono. A vara de ferro com que ele há de reger as nações já aparece no Salmo 2:9."),
      misterio("joao", ["O livro de Daniel me chama de grande príncipe.", "Comandei anjos em uma guerra no céu.", "Meu adversário nessa guerra foi o dragão."], ["Miguel", "Gabriel", "Elias", "Josué"], "Apocalipse 12:7 e 8. O dragão não venceu e perdeu o lugar no céu. Miguel também aparece em Daniel 12:1 e em Judas 9."),
      escolha("joao", "Que nome o capítulo 12 dá ao dragão e que lembra a história do Éden?", ["A antiga serpente", "O leão que ruge", "O príncipe da Pérsia", "O anjo do abismo"], "Apocalipse 12:9. O próprio texto explica: é o Diabo e Satanás, que engana todo o mundo. Em Gênesis 3:13, Eva disse que a serpente a enganou."),
      lacuna("joao", "E eles o venceram pelo ___ do Cordeiro e pela palavra do seu testemunho", "Apocalipse 12:11", ["sangue", "exército", "trovão", "cetro"], "Apocalipse 12:11. O acusador perdeu. Os irmãos venceram pelo que o Cordeiro fez e por não negarem a fé, nem diante da morte."),
    ],
    [
      pares("joao", "Ligue cada detalhe da besta do mar ao que o texto diz:", [["Aparência geral", "Leopardo"], ["Pés", "Urso"], ["Boca", "Leão"], ["Poder e trono", "Dados pelo dragão"]], "Apocalipse 13:2. Daniel 7:3 a 7 mostra um leão, um urso e um leopardo saindo do mar, um depois do outro. Aqui eles aparecem em uma só besta."),
      quem("joao", "Quem é semelhante à besta? quem poderá batalhar contra ela?", ["Os que adoravam a besta", "Os quatro seres viventes", "Os santos perseguidos", "Miguel e os seus anjos"], "Apocalipse 13:4. Em Êxodo 15:11, Israel perguntou quem é como o Senhor. Aqui o mesmo tipo de pergunta vira louvor à besta."),
      escolha("joao", "O que havia de estranho na besta que subiu da terra?", ["Tinha chifres como de cordeiro e voz de dragão", "Tinha asas como de águia e voz de muitas águas", "Tinha corpo de leão e falava como uma criança", "Tinha dentes de ferro e não conseguia falar"], "Apocalipse 13:11. A aparência lembra um cordeiro, mas a fala mostra de que lado ela está. O texto conta que ela enganava com sinais."),
      fato("joao", "Assim como em Apocalipse 13, no livro de Daniel houve uma ordem de morte para quem não adorasse uma imagem.", true, "Apocalipse 13:15. Em Daniel 3:4 a 6, a imagem era a de Nabucodonosor, e o castigo era a fornalha. Os três amigos de Daniel não se curvaram."),
      mito("joao", "No Apocalipse, só os seguidores da besta levam uma marca ou um nome na testa.", false, "Apocalipse 13:16 e 14:1. Logo depois do sinal da besta, João vê pessoas com o nome do Pai na testa. O livro mostra dois povos, cada um com o seu sinal."),
    ],
    [
      onde("joao", "Depois das bestas, onde João vê o Cordeiro em pé?", ["No monte Sião", "No monte Sinai", "No monte Carmelo", "No monte das Oliveiras"], "Apocalipse 14:1. O dragão e as bestas não têm a última palavra. O Cordeiro está firme, com os que levam o nome do Pai."),
      ordem("joao", "Coloque as mensagens do capítulo 14 em ordem:", ["Aviso a quem adora a besta", "Evangelho eterno a toda nação", "Bênção aos que morrem no Senhor", "Anúncio da queda de Babilônia"], [1, 3, 0, 2], "Apocalipse 14:6 a 13. Três anjos falam, um depois do outro, e então vem uma voz do céu. O primeiro chama todos a adorar aquele que fez o céu e a terra."),
      montar("joao", "para que descansem dos seus trabalhos", "Apocalipse 14:13", ["ferro", "cantaram"], "Apocalipse 14:13. É a promessa do Espírito aos que morrem no Senhor. Dois versículos antes, os que adoram a besta não têm repouso.", ["para que dos seus trabalhos descansem"]),
      escolha("joao", "Um semelhante a filho de homem aparece sentado sobre uma nuvem branca. O que ele tem na cabeça?", ["Uma coroa de ouro", "Muitos diademas", "Um arco-íris", "Uma mitra de linho"], "Apocalipse 14:14. Em Daniel 7:13 e 14, o como filho de homem vem com as nuvens e recebe um reino que não será destruído. A coroa combina com essa cena."),
      escolha("joao", "O capítulo 14 termina com duas colheitas. A primeira é a da seara. Qual é a segunda?", ["A das uvas da vinha", "A das azeitonas do monte", "A dos figos do deserto", "A do linho do campo"], "Apocalipse 14:18 e 19. As uvas vão para o lagar. Joel 3:13 já juntava a foice, a seara madura e o lagar cheio para falar do juízo das nações."),
    ],
  ], {
    nomes: ["Sinais no céu", "As duas bestas", "O Cordeiro e a colheita"],
    falas: [
      ["Eu estava na ilha de Patmos quando vi estes sinais no céu. Primeiro uma mulher, depois um inimigo assustador.", "Leia com calma e sem medo. O próprio texto diz quem é o inimigo e conta como ele foi derrotado."],
      ["Agora vi subir uma besta do mar e outra da terra. Eu conto o que vi, com as imagens que os profetas já usavam.", "Se você conhece o livro de Daniel, vai reconhecer muita coisa. Repare também em como a mentira tenta imitar a verdade."],
      ["Depois de tanta escuridão, olhei de novo e a cena era outra. Havia harpas, um cântico novo e anjos com mensagens.", "Aqui os detalhes contam. Preste atenção na ordem das vozes e no que os profetas antigos já tinham visto."],
    ],
  }),
  capitulo(706, "As taças e a queda da Babilônia", "A cidade que se achava segura", "🏺", ["Apocalipse", "Êxodo", "Jeremias"], [
    [
      escolha("joao", "Junto ao mar de vidro, os vencedores cantam o cântico do Cordeiro e o de quem mais?", ["Moisés", "Davi", "Débora", "Salomão"], "Apocalipse 15:2 e 3. Em Êxodo 15, Moisés e Israel cantaram depois de atravessar o mar. Aqui os vencedores também cantam junto a um mar."),
      fato("joao", "O santuário se encheu de fumaça, e ninguém podia entrar até as sete pragas terminarem.", true, "Apocalipse 15:8. Lembra Êxodo 40:35, quando a glória do Senhor encheu o tabernáculo e nem Moisés podia entrar."),
      lacuna("joao", "Na verdade, ó Senhor Deus Todo-Poderoso, verdadeiros e justos são os teus ___", "Apocalipse 16:7", ["juízos", "exércitos", "profetas", "trovões"], "Apocalipse 16:7. A voz vem do altar. No capítulo 19, a multidão no céu repete quase as mesmas palavras."),
      escolha("joao", "Como as pessoas reagiram ao grande calor da quarta taça?", ["Blasfemaram e não se arrependeram", "Pediram perdão e adoraram a Deus", "Fugiram para o outro lado do mar", "Quebraram a imagem da besta"], "Apocalipse 16:9. A cena lembra o Faraó, que via as pragas e continuava de coração duro. O texto repete isso na quinta taça."),
      onde("joao", "Em que lugar, com nome em hebraico, os reis são reunidos para a batalha?", ["Armagedom", "Gólgota", "Betesda", "Gabatá"], "Apocalipse 16:14 e 16. O nome só aparece aqui em toda a Bíblia. No meio da cena há um aviso: bem-aventurado aquele que vigia."),
    ],
    [
      pares("joao", "Ligue cada taça à praga do Egito que ela lembra:", [["Primeira taça", "Feridas nas pessoas"], ["Terceira taça", "Rios em sangue"], ["Quinta taça", "Trevas"], ["Sétima taça", "Chuva de pedras"]], "Apocalipse 16:2 a 21. As pragas estão em Êxodo 7 a 10. No Egito, elas vieram antes da libertação do povo de Deus."),
      onde("joao", "A mulher do capítulo 17 segura um cálice de ouro. Que cidade Jeremias tinha chamado de copo de ouro?", ["Babilônia", "Nínive", "Damasco", "Samaria"], "Apocalipse 17:4 e 5. Jeremias 51:7 diz que as nações beberam do vinho dela. O nome escrito na testa da mulher é o mesmo dessa cidade."),
      numero("joao", "Por quantas horas os dez reis recebem autoridade junto com a besta?", ["1 hora", "3 horas", "7 horas", "12 horas"], 0, "Apocalipse 17:12. É um poder que passa rápido. No capítulo 18, a expressão numa só hora volta três vezes, no choro pela grande cidade."),
      escolha("joao", "O anjo explica o que são as muitas águas onde a mulher se assenta. O que são?", ["Povos, multidões, nações e línguas", "Os quatro rios que saíam do jardim do Éden", "As lágrimas de todos os mártires", "Os mares por onde os navios passavam"], "Apocalipse 17:15. Aqui o próprio texto explica o símbolo. Jeremias 51:13 também diz que Babilônia habitava sobre muitas águas."),
      fato("joao", "A besta e os dez chifres se voltam contra a mulher e a destroem.", true, "Apocalipse 17:16 e 17. No começo do capítulo, a mulher ia montada na besta. O texto diz que até essa virada cumpre o intento de Deus."),
    ],
    [
      escolha("joao", "Uma voz do céu chama o povo de Deus a sair de Babilônia. Que profeta já tinha feito um apelo assim?", ["Jeremias", "Jonas", "Malaquias", "Ageu"], "Apocalipse 18:4. Jeremias 51:45 traz quase as mesmas palavras. O motivo aparece no texto: não participar dos pecados dela."),
      quem("joao", "Estou assentada como rainha, e não sou viúva, e de modo algum verei o pranto.", ["Babilônia", "Jezabel", "A rainha de Sabá", "A noiva do Cordeiro"], "Apocalipse 18:7. Ela diz isso em seu coração. Em Isaías 47:8, a antiga Babilônia também dizia que nunca ficaria viúva."),
      escolha("joao", "A lista de mercadorias da grande cidade começa com ouro e prata. Com o que ela termina?", ["Escravos e almas de homens", "Cavalos e carros de guerra", "Vinho, azeite e flor de farinha", "Canela, mirra e incenso"], "Apocalipse 18:12 e 13. O fim da lista mostra que ali até pessoas eram tratadas como mercadoria."),
      ordem("joao", "Coloque as cenas do capítulo 18 em ordem:", ["Os marinheiros lamentam", "Um anjo lança uma pedra no mar", "Os reis da terra lamentam", "Os mercadores lamentam"], [2, 3, 0, 1], "Apocalipse 18:9 a 21. Os três grupos choram de longe. Em Ezequiel 27:29 a 32, os marinheiros também lamentam a queda de Tiro com pó na cabeça."),
      montar("joao", "e nunca mais será achada", "Apocalipse 18:21", ["mercadores", "vinho"], "Apocalipse 18:21. Em Jeremias 51:63 e 64, um livro amarrado a uma pedra foi lançado no Eufrates como sinal de que Babilônia afundaria.", ["e nunca será achada mais", "e nunca será mais achada", "e nunca mais achada será"]),
    ],
  ], {
    nomes: ["As sete taças", "A mulher e a besta", "Caiu a grande cidade"],
    falas: [
      ["Vi sete anjos saírem do santuário e receberem sete taças de ouro. Antes disso, porém, ouvi gente cantando.", "Os livros mais antigos da Bíblia ajudam muito a entender o que eu vi. Veja quantas histórias você reconhece."],
      ["Um dos anjos me levou a um deserto para ver uma mulher montada em uma besta. Fiquei muito admirado!", "Ele me explicou algumas coisas da visão. Onde ele explicou, guarde a resposta. Onde ele se calou, tenha humildade."],
      ["Ouvi que a grande cidade tinha caído. Ela tinha luxo, comércio e música, e se achava segura para sempre.", "Muita gente chorou por ela. Repare em quem chora, no que perderam e no que os profetas já tinham avisado."],
    ],
  }),
  capitulo(707, "O cavaleiro e o juízo", "Fiel, verdadeiro e justo", "⚔️", ["Apocalipse", "Isaías", "Ezequiel"], [
    [
      escolha("joao", "Que palavra de louvor é dita quatro vezes no começo do capítulo 19?", ["Aleluia", "Hosana", "Maranata", "Selá"], "Apocalipse 19:1 a 6. Ela é comum nos Salmos e significa louvai ao Senhor. No Novo Testamento, só aparece neste capítulo."),
      escolha("joao", "O texto explica o que é o linho fino da noiva do Cordeiro. O que é?", ["As obras justas dos santos", "As asas dos anjos do trono", "As nuvens da glória de Deus", "As orações dos profetas"], "Apocalipse 19:8. Foi permitido a ela vestir esse linho. Já a mulher do capítulo 17 se vestia de púrpura e escarlata."),
      montar("joao", "Bem-aventurados aqueles que são chamados à ceia das bodas do Cordeiro", "Apocalipse 19:9", ["espada", "fugiram"], "Apocalipse 19:9. João recebeu a ordem de escrever essa frase. Isaías 25:6 já falava de um banquete que Deus prepara para todos os povos."),
      fato("joao", "João se ajoelhou para adorar o anjo, e o anjo aceitou a adoração.", false, "Apocalipse 19:10. O anjo o impediu, disse que também era servo e mandou adorar a Deus. A mesma coisa acontece de novo no capítulo 22."),
      misterio("joao", ["João me viu montado em um cavalo branco.", "Sou chamado Fiel e Verdadeiro.", "O meu nome é o Verbo de Deus."], ["Jesus", "Miguel", "Gabriel", "Elias"], "Apocalipse 19:11 a 13. O Evangelho de João também começa chamando Jesus de Verbo, em João 1:1 e 14."),
    ],
    [
      pares("joao", "Ligue cada detalhe do cavaleiro ao que João viu:", [["Olhos", "Chama de fogo"], ["Cabeça", "Muitos diademas"], ["Boca", "Espada afiada"], ["Manto", "Salpicado de sangue"]], "Apocalipse 19:12 a 15. Os olhos de fogo e a espada na boca já estavam na primeira visão de João, em Apocalipse 1:14 e 16."),
      fato("joao", "Os exércitos do céu seguem o cavaleiro vestidos com armaduras de bronze.", false, "Apocalipse 19:14. Eles vestem linho fino, branco e puro. O texto não descreve nenhuma arma com eles. A espada sai da boca do cavaleiro."),
      escolha("joao", "O cavaleiro pisa o lagar da ira de Deus. Que profeta já tinha descrito alguém que pisa o lagar sozinho?", ["Isaías", "Jonas", "Ageu", "Naum"], "Apocalipse 19:15. Em Isaías 63:1 a 3, quem vem com as roupas manchadas diz que fala em justiça e é poderoso para salvar."),
      escolha("joao", "O capítulo 19 fala de duas ceias. Quem é chamado para a segunda, a grande ceia de Deus?", ["As aves do céu", "Os reis do oriente", "Os vinte e quatro anciãos", "Os marinheiros"], "Apocalipse 19:17 e 18. A imagem vem de Ezequiel 39:17 a 20. A primeira ceia é a das bodas do Cordeiro, um convite bem diferente."),
      numero("joao", "No fim do capítulo 19, quantos são lançados vivos no lago de fogo?", ["1", "2", "3", "10"], 1, "Apocalipse 19:20. São a besta e o falso profeta. O livro mostrou primeiro o dragão, depois as bestas. Na queda é o contrário: elas caem no capítulo 19, e ele no 20."),
    ],
    [
      fato("joao", "O dragão foi trancado no abismo para que não enganasse mais as nações.", true, "Apocalipse 20:2 e 3. O texto diz que isso dura até se completarem os mil anos. Ele é chamado de novo de antiga serpente, como no capítulo 12."),
      escolha("joao", "Gogue e Magogue aparecem em Apocalipse 20. Que profeta já tinha usado esses nomes?", ["Ezequiel", "Habacuque", "Oseias", "Miqueias"], "Apocalipse 20:8 e 9. Ezequiel 38 e 39 fala de Gogue, da terra de Magogue. Nos dois livros, o ataque termina com fogo mandado por Deus."),
      mito("joao", "O diabo é o rei do inferno e fica lá castigando as pessoas.", false, "Apocalipse 20:10. No texto ele não governa nada ali. Ele é lançado no lago de fogo e também recebe o castigo."),
      escolha("joao", "Depois do juízo diante do trono branco, o que é lançado no lago de fogo?", ["A morte e o inferno", "O sol, a lua e as estrelas", "O mar e os grandes rios", "Os livros que foram abertos"], "Apocalipse 20:14. A própria morte é derrotada. Paulo também a chamou de último inimigo, em 1 Coríntios 15:26."),
      ordem("joao", "Coloque as cenas do capítulo 20 na ordem do texto:", ["Fogo desce do céu", "Os livros são abertos", "O dragão é amarrado", "Satanás é solto"], [2, 3, 0, 1], "Apocalipse 20:2 a 12. Daniel 7:9 e 10 também mostra tronos e livros abertos no juízo. Aqui abre-se ainda outro livro, o da vida."),
    ],
  ], {
    nomes: ["Festa no céu", "O cavaleiro", "O grande trono branco"],
    falas: [
      ["Na terra, muitos choravam pela grande cidade. No céu, ouvi uma multidão louvando, com voz de muitas águas.", "Havia até convite de casamento! E, no meio de tanta alegria, tive uma conversa com o anjo que nunca esqueci."],
      ["Vi o céu aberto. Olhe bem para aquele que vem à frente: cada detalhe dele diz alguma coisa.", "Os profetas usaram imagens fortes para falar da justiça de Deus. Eu reconheci várias delas nesta visão."],
      ["Cristãos sinceros entendem este capítulo de formas diferentes. Aqui vamos ficar com o que o texto diz.", "E ele diz com clareza que o mal tem fim e que Deus julga com justiça. Leia devagar, cena por cena."],
    ],
  }),
  capitulo(708, "Novo céu e nova terra", "O fim que conversa com o começo", "🌅", ["Apocalipse", "Gênesis", "Isaías"], [
    [
      escolha("joao", "João vê um novo céu e uma nova terra. O que ele diz que já não existe?", ["O mar", "As árvores", "Os montes", "Os rios"], "Apocalipse 21:1. No capítulo 13, foi do mar que a besta subiu. A promessa de novos céus e nova terra já estava em Isaías 65:17."),
      escolha("joao", "No Éden, Adão se escondeu de Deus. O que a voz do trono anuncia agora?", ["Deus habitará com os homens", "Deus enviará outro dilúvio", "Os homens construirão um altar", "Os anjos guardarão a cidade"], "Apocalipse 21:3. Em Levítico 26:11 e 12, Deus já prometia pôr o seu tabernáculo no meio do povo. A mesma promessa volta aqui, no fim da Bíblia."),
      lacuna("joao", "Ele enxugará de seus olhos toda ___", "Apocalipse 21:4", ["lágrima", "poeira", "sombra", "fumaça"], "Apocalipse 21:4. Isaías 25:8 já dizia que Deus aniquilaria a morte e enxugaria o choro de todos. Em Gênesis 3, a dor e a volta ao pó foram anunciadas."),
      quem("joao", "Eis que faço novas todas as coisas.", ["Aquele que está no trono", "O anjo que media a cidade", "Um dos vinte e quatro anciãos", "João, na ilha de Patmos"], "Apocalipse 21:5. Ele manda João escrever, porque estas palavras são fiéis e verdadeiras. Em Isaías 43:19, Deus também anunciou que faria uma coisa nova."),
      fato("joao", "Quem tem sede recebe de graça a água da fonte da vida.", true, "Apocalipse 21:6. Isaías 55:1 já convidava quem tem sede e não tem dinheiro. O convite volta em Apocalipse 22:17."),
    ],
    [
      escolha("joao", "Um dos anjos das taças já tinha mostrado a João a grande prostituta. O que um deles mostra agora?", ["A noiva do Cordeiro", "O trono da besta", "O jardim do Getsêmani", "A arca de Noé"], "Apocalipse 21:9 e 10. O convite usa as mesmas palavras de Apocalipse 17:1. O livro põe lado a lado duas mulheres que são também duas cidades."),
      pares("joao", "Ligue cada parte da cidade santa à sua descrição:", [["Portas", "Nomes das doze tribos"], ["Fundamentos", "Nomes dos doze apóstolos"], ["Muro", "Construído de jaspe"], ["Praça", "Ouro puro como vidro"]], "Apocalipse 21:12 a 21. Tribos de Israel e apóstolos do Cordeiro têm os nomes escritos na mesma cidade."),
      escolha("joao", "A cidade tinha comprimento, largura e altura iguais. Que parte do templo de Salomão também era assim?", ["O lugar santíssimo", "O pórtico da entrada", "O pátio dos sacerdotes", "O altar de bronze"], "Apocalipse 21:16. Em 1 Reis 6:20, essa sala tinha vinte côvados em cada medida e era coberta de ouro puro, como a cidade que João viu."),
      fato("joao", "João viu um grande templo no centro da nova Jerusalém.", false, "Apocalipse 21:22. O santuário dela é o Senhor Deus e o Cordeiro. Ezequiel, em sua visão, tinha visto um templo com muitos detalhes."),
      lacuna("joao", "porém a glória de Deus a tem alumiado, e o Cordeiro é a sua ___", "Apocalipse 21:23", ["lâmpada", "muralha", "coroa", "colheita"], "Apocalipse 21:23. A cidade não precisa do sol nem da lua, criados em Gênesis 1:16. Isaías 60:19 já dizia que o Senhor seria a luz perpétua."),
    ],
    [
      pares("joao", "Ligue cada cena de Gênesis 2 e 3 ao que responde a ela em Apocalipse 22:", [["Rio que regava o Éden", "Rio da água da vida"], ["A terra é amaldiçoada", "Não haverá mais maldição"], ["Adão se esconde de Deus", "Os servos verão a sua face"], ["Caminho da árvore fechado", "Direito à árvore da vida"]], "Apocalipse 22:1 a 14. O que se perdeu no começo da Bíblia aparece restaurado no fim. O rio e a árvore da vida agora estão em uma cidade."),
      escolha("joao", "Para que servem as folhas da árvore da vida?", ["Para a cura das nações", "Para a coroa dos vencedores", "Para cobrir a nudez do povo", "Para o incenso do santuário"], "Apocalipse 22:2. Ezequiel 47:12 já falava de árvores à beira de um rio, com fruto todo mês e folhas que servem de remédio."),
      escolha("joao", "Daniel recebeu a ordem de selar o seu livro. Que ordem João recebeu no capítulo 22?", ["Não selar as palavras", "Queimar o livro no altar", "Ler o livro só aos anciãos", "Lançar o livro no rio"], "Apocalipse 22:10. O contraste é com Daniel 12:4. O livro de João é para ser aberto e ouvido, e o motivo dado é que o tempo está próximo."),
      numero("joao", "Em quantos versículos do Apocalipse aparece uma bênção com a palavra bem-aventurado?", ["3 versículos", "5 versículos", "7 versículos", "12 versículos"], 2, "Apocalipse 22:7 e 14. As outras estão em 1:3, 14:13, 16:15, 19:9 e 20:6. A primeira e a sexta falam de quem guarda as palavras do livro."),
      montar("joao", "A graça do Senhor Jesus seja com todos", "Apocalipse 22:21", ["dragão", "fugiram"], "Apocalipse 22:21. Depois de tantas batalhas, a última frase da Bíblia fala de graça. Um versículo antes, João responde a Jesus com um pedido: vem."),
    ],
  ], {
    nomes: ["Tudo novo", "A cidade santa", "De volta ao jardim"],
    falas: [
      ["Chegamos à parte que eu mais gosto de contar. Depois de tanta luta, ouvi promessas que me encheram de esperança.", "Se hoje você está triste ou cansado, leia estas palavras devagar. Elas são fiéis e verdadeiras."],
      ["O anjo me levou a um monte bem alto e me mostrou uma cidade que brilhava com a glória de Deus.", "Ele tinha uma cana de ouro para medir tudo. Repare nas medidas, nos materiais e nos nomes escritos."],
      ["Lembra das primeiras páginas da Bíblia, com o jardim do Éden? Tenha essa história na cabeça agora.", "As últimas páginas respondem às primeiras. Estas são as perguntas mais fundas da jornada. Vá com calma!"],
    ],
  }),
];
