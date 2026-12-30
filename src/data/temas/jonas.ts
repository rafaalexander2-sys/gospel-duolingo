import type { Capitulo } from "@/types";
import { fato, escolha, onde, quem, numero, misterio, lacuna, montar, pares, ordem, capitulo } from "../atalhos";

export const livroDeJonas: Capitulo[] = [
  capitulo(501, "A fuga e o peixe", "Ninguém foge de Deus", "🌊", ["Jonas"], [
    [
      escolha("jonas", "Por que Deus mandou Jonas clamar contra Nínive?", ["Por causa da maldade dela", "Porque ela roubou o templo", "Porque ela matou um profeta", "Por causa de uma dívida antiga"], "Jonas 1:2. Deus via o que acontecia lá. Avisar a cidade já era dar uma chance a ela."),
      onde("jonas", "Jonas encontrou um navio para fugir", ["Em Jope", "Em Tiro", "Em Sidom", "Em Cesareia"], "Jonas 1:3. O porto ficava na costa de Israel. Séculos depois, Pedro também esteve ali, em Atos 10."),
      fato("jonas", "Jonas entrou no navio escondido, sem pagar a passagem.", false, "Jonas 1:3. Ele pagou para fugir. A desobediência custou caro desde o primeiro passo."),
      escolha("jonas", "O que os marinheiros jogaram no mar para aliviar o navio?", ["A carga", "As velas", "Os remos", "A âncora"], "Jonas 1:5. Eles abriram mão do que levavam para tentar salvar a vida de todos."),
      quem("jonas", "Levanta-te, clama ao teu deus; talvez assim ele se lembre de nós", ["O mestre do navio", "Um anjo do Senhor", "O rei de Nínive", "O pai de Jonas"], "Jonas 1:6. Que cena! Um homem que não conhecia o Senhor precisou mandar o profeta orar."),
    ],
    [
      pares("jonas", "Ligue cada um ao que fez na tempestade:", [["Deus", "Mandou um grande vento"], ["Marinheiros", "Clamaram aos seus deuses"], ["Mestre do navio", "Acordou quem dormia"], ["Jonas", "Admitiu que a culpa era sua"]], "Jonas 1:4 a 12. No meio do medo de todos, a verdade veio à tona."),
      lacuna("jonas", "Eu sou hebreu, e temo ao Senhor, o Deus do céu, que fez o ___ e a terra seca.", "Jonas 1:9", ["mar", "sol", "fogo", "trigo"], "Jonas 1:9. Jonas disse isso no meio da tempestade, fugindo justamente de quem criou aquelas águas."),
      escolha("jonas", "Jonas disse: lançai-me ao mar. O que os marinheiros fizeram primeiro?", ["Remaram para voltar à terra", "Jogaram Jonas sem pensar", "Amarraram Jonas no mastro", "Riram e voltaram ao trabalho"], "Jonas 1:12 e 13. Eles tentaram salvar um estranho. O mar, porém, ficava cada vez mais bravo."),
      fato("jonas", "Antes de lançar Jonas ao mar, os marinheiros clamaram ao Senhor.", true, "Jonas 1:14. Antes, cada um chamava o seu deus. Agora eles pediam ao Deus de Jonas para não morrerem."),
      escolha("jonas", "Com o mar já calmo, o que os marinheiros fizeram?", ["Ofereceram sacrifícios a Deus", "Seguiram viagem até Nínive", "Mergulharam atrás de Jonas", "Venderam as coisas de Jonas"], "Jonas 1:16. Até na fuga de Jonas, gente de outros povos passou a temer ao Senhor."),
    ],
    [
      fato("jonas", "Na oração, Jonas reclama que Deus não respondeu ao seu clamor.", false, "Jonas 2:2. Ele diz que clamou na angústia e que Deus ouviu a sua voz."),
      escolha("jonas", "O que Jonas conta que se enrolou na cabeça dele?", ["Algas", "Cordas", "Redes", "Cabelos"], "Jonas 2:5. A oração descreve o afogamento: a água em volta, o abismo e a sensação de fim."),
      lacuna("jonas", "tu, Senhor meu Deus, fizeste subir da ___ a minha vida.", "Jonas 2:6", ["cova", "cidade", "praia", "montanha"], "Jonas 2:6. Jonas tinha descido ao porto, ao navio, ao porão e ao fundo do mar. Agora Deus o fez subir."),
      montar("jonas", "eu me lembrei do Senhor", "Jonas 2:7", ["subir", "nenhuma"], "Jonas 2:7. Quando as forças dele acabaram, a oração ainda chegou até Deus.", ["do Senhor eu me lembrei"]),
      escolha("jonas", "O que Jonas prometeu a Deus no fim da oração?", ["Cumprir os votos que fez", "Nunca mais viajar de navio", "Construir um altar na praia", "Voltar para a casa do pai"], "Jonas 2:9. Ele agradeceu ainda dentro do peixe, antes de ser colocado em terra firme."),
    ],
  ], {
    nomes: ["A viagem errada", "Homem ao mar", "Oração no fundo"],
    falas: [
      ["Oi, eu sou Jonas, profeta de Deus. Um dia recebi uma missão e não gostei nem um pouco dela.", "Em vez de obedecer, fiz as malas. Achei que dava para ir longe de Deus. Que ideia a minha!"],
      ["O navio parecia que ia se partir, e todos a bordo estavam com medo. Eu precisava falar a verdade.", "Aqueles marinheiros me surpreenderam. Eles não conheciam o meu Deus, mas veja como agiram."],
      ["Escuro, água por todo lado, e eu lá embaixo. Achei que era o meu fim.", "Foi no lugar mais fundo que eu finalmente orei. Vem ouvir o que eu disse."],
    ],
  }),
  capitulo(502, "Nínive e a planta", "O tamanho da misericórdia", "🌿", ["Jonas", "2 Reis", "Mateus"], [
    [
      fato("jonas", "No segundo chamado, Jonas se levantou e foi para Nínive.", true, "Jonas 3:2 e 3. A missão era a mesma. Quem mudou foi Jonas, pelo menos nos pés."),
      misterio("jonas", ["Levantei do meu trono e tirei o manto.", "Me cobri de pano de saco e sentei em cinzas.", "A notícia de uma pregação chegou até mim."], ["O rei de Nínive", "O rei da Pérsia", "O rei Salomão", "O rei Herodes"], "Jonas 3:6. O homem mais poderoso da cidade se humilhou. No texto, o nome dele nem aparece."),
      escolha("jonas", "Além das pessoas, quem ficou sem comer e foi coberto de saco?", ["Os animais", "As estátuas", "Os marinheiros", "Os reis vizinhos"], "Jonas 3:7 e 8. O decreto falava de bois e ovelhas. A cidade inteira mostrou que levava o aviso a sério."),
      lacuna("jonas", "convertam-se, cada um do seu mau ___, e da violência que há nas suas mãos.", "Jonas 3:8", ["caminho", "sonho", "vizinho", "humor"], "Jonas 3:8. O decreto não pedia só jejum. Pedia mudança de vida, e isso incluía largar a violência."),
      fato("jonas", "O decreto da cidade garantia que Deus ia perdoar a todos.", false, "Jonas 3:9 e 10. O decreto dizia: quem sabe? Eles se arrependeram sem ter garantia, e Deus os poupou."),
    ],
    [
      escolha("jonas", "Segundo o próprio Jonas, por que ele tinha fugido no começo?", ["Sabia que Deus é misericordioso", "Tinha medo de morrer em Nínive", "Achava que não sabia falar bem", "Queria conhecer outras terras"], "Jonas 4:2. Ele não queria que Nínive fosse perdoada. O problema dele era com a bondade de Deus."),
      lacuna("jonas", "É razoável essa tua ___?", "Jonas 4:4", ["ira", "fome", "fuga", "festa"], "Jonas 4:4. Deus não gritou com Jonas. Fez uma pergunta para ele pensar no que sentia."),
      onde("jonas", "Jonas fez uma barraca e esperou para ver o que aconteceria", ["Fora de Nínive, ao oriente", "No porto da cidade de Jope", "No meio da praça de Nínive", "Na porta do templo de Jerusalém"], "Jonas 4:5. Ele ainda queria saber o que seria da cidade, mesmo depois de Deus ter mostrado compaixão."),
      fato("jonas", "O livro diz que Jonas ficou muito alegre por causa de uma planta.", true, "Jonas 4:6. É a única vez que o livro fala da alegria dele. O motivo foi um pouco de sombra."),
      ordem("jonas", "Coloque a lição da planta em ordem:", ["Jonas desmaiou de calor", "A planta cresceu", "Deus perguntou da raiva pela planta", "Um bicho feriu a planta"], [1, 3, 0, 2], "Jonas 4:6 a 9. Deus mandou a planta, o bicho e o vento. Tudo fazia parte da aula."),
    ],
    [
      escolha("jonas", "O que Deus mostrou a Jonas ao falar da planta que secou?", ["Que Deus tinha pena da cidade", "Que era hora de plantar outra", "Que o deserto era lugar ruim", "Que Jonas trabalhou à toa"], "Jonas 4:10 e 11. Jonas lamentou uma planta que nem cultivou. Deus se importava com uma cidade inteira."),
      numero("jonas", "Nínive tinha mais de quantas pessoas que não sabiam distinguir a mão direita da esquerda?", ["12 mil", "40 mil", "120 mil", "600 mil"], 2, "Jonas 4:11. O texto não explica a expressão. Deus se importava com toda aquela gente e lembrou até dos animais."),
      fato("jonas", "O livro termina com Jonas pedindo perdão a Deus.", false, "Jonas 4:11. Termina com uma pergunta de Deus. Não sabemos o que Jonas respondeu, e a pergunta fica para nós."),
      escolha("jonas", "Jonas também aparece em 2 Reis. O que ele tinha anunciado ali?", ["Israel teria de volta seu território", "O templo seria destruído pelo fogo", "O rei Jeroboão perderia a coroa", "Viriam sete anos de fome"], "2 Reis 14:24 e 25. Deus foi bom com Israel mesmo com um rei mau. Jonas conhecia de perto essa misericórdia."),
      montar("jonas", "eis aqui quem é maior do que Jonas", "Mateus 12:41", ["ventre", "nunca"], "Mateus 12:39 a 41. Jesus falava de si mesmo. Pediram um sinal, e ele apontou para os três dias de Jonas no peixe."),
    ],
  ], {
    nomes: ["A cidade que ouviu", "Raiva à sombra", "Alguém maior"],
    falas: [
      ["Ganhei uma segunda chance. O meu aviso para a cidade foi bem curto.", "O que aconteceu em Nínive foi enorme. Repare em quem deu o exemplo."],
      ["Vou ser sincero: não gostei do que Deus fez com aquela cidade. Fui reclamar com ele.", "Ele teve paciência comigo e me deu uma aula ao ar livre. Quer assistir?"],
      ["A minha história acaba de um jeito diferente, e ainda aparece em outros livros da Bíblia.", "Séculos depois, Jesus falou de mim. Nem eu imaginava aonde isso ia chegar."],
    ],
  }),
];
