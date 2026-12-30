import type { Capitulo } from "@/types";
import { fato, mito, escolha, onde, quem, numero, misterio, lacuna, montar, pares, ordem, capitulo } from "../atalhos";

export const vidaDeDavi: Capitulo[] = [
  capitulo(401, "O pastor escolhido", "Do campo ao campo de batalha", "🐑", ["1 Samuel"], [
    [
      escolha("davi", "Por que Samuel teve medo de ir ungir um novo rei?", ["Saul podia matá-lo", "Ele não sabia o caminho", "Jessé era seu inimigo", "O povo não queria um rei"], "1 Samuel 16:2. Saul ainda estava no trono. Ungir outro rei parecia traição, e Samuel sabia do risco."),
      onde("davi", "Samuel ungiu Davi como futuro rei", ["Em Belém", "Em Hebrom", "Em Ramá", "Em Siló"], "1 Samuel 16:4 e 13. Era a cidade da família de Davi. Muito tempo depois, Jesus nasceria ali."),
      fato("davi", "Ao ver Eliabe, o irmão mais velho, Samuel achou que ele era o escolhido.", true, "1 Samuel 16:6 e 7. Eliabe era alto e tinha boa aparência, mas Deus disse que não era ele."),
      lacuna("davi", "o homem olha para o que está diante dos olhos, porém o Senhor olha para o ___", "1 Samuel 16:7", ["coração", "tamanho", "passado", "rosto"], "1 Samuel 16:7. Até um profeta experiente como Samuel precisou aprender isso."),
      escolha("davi", "O que Samuel disse ao saber que faltava o filho mais novo?", ["Ninguém se senta até ele chegar", "Vamos comer e depois ele vem", "Ele é novo demais para vir", "Amanhã eu volto para vê-lo"], "1 Samuel 16:11. O pai nem tinha chamado Davi para a cerimônia. Todos tiveram que esperar por ele."),
    ],
    [
      escolha("davi", "Saul gostou muito de Davi. Que função deu a ele?", ["Escudeiro", "Copeiro", "Sacerdote", "Cozinheiro"], "1 Samuel 16:21. O escudeiro carregava as armas do rei. Davi, já ungido, passou a servir bem perto do trono."),
      onde("davi", "Israel e os filisteus ficaram frente a frente, e um gigante desafiava todos", ["No vale de Elá", "No monte Carmelo", "No mar da Galileia", "No monte das Oliveiras"], "1 Samuel 17:2 e 3. Cada exército estava em um monte, com o vale no meio."),
      numero("davi", "Por quantos dias Golias repetiu o desafio?", ["7 dias", "12 dias", "40 dias", "70 dias"], 2, "1 Samuel 17:16. Ele vinha de manhã e à tarde, e ninguém aceitava lutar."),
      escolha("davi", "O que Davi foi fazer no acampamento do exército?", ["Levar comida aos irmãos", "Se alistar como soldado", "Tocar para animar as tropas", "Vender as ovelhas do pai"], "1 Samuel 17:17 e 18. Jessé mandou grãos, pães e queijos, e queria notícias dos filhos."),
      quem("davi", "Eu conheço a tua presunção, e a maldade do teu coração", ["Eliabe", "Golias", "Jessé", "Abner"], "1 Samuel 17:28. O irmão mais velho se irritou com as perguntas de Davi. Davi não brigou e seguiu em frente."),
    ],
    [
      escolha("davi", "O que Davi contou a Saul para mostrar que podia lutar?", ["Que matou um leão e um urso", "Que era o melhor com a espada", "Que Samuel o tinha treinado", "Que já tinha vencido gigantes"], "1 Samuel 17:34 a 37. Para Davi, o Deus que o livrou das feras também o livraria do gigante."),
      fato("davi", "Golias achou uma ofensa Davi vir contra ele com um cajado.", true, "1 Samuel 17:43. Ele perguntou se era um cão para o enfrentarem com paus. Não levou Davi a sério."),
      montar("davi", "toda a terra saiba que há Deus em Israel", "1 Samuel 17:46", ["fugiu", "gigantes"], "1 Samuel 17:46. Davi não lutava para ficar famoso. Queria que todos soubessem quem é Deus.", ["toda a terra saiba que em Israel há Deus", "saiba toda a terra que há Deus em Israel"]),
      ordem("davi", "Coloque o dia da batalha em ordem:", ["Os filisteus fugiram", "Davi correu na direção do gigante", "Davi tirou a armadura do rei", "A pedra acertou Golias"], [2, 1, 3, 0], "1 Samuel 17:39 a 51. Antes, em 17:24, os soldados fugiam ao ver Golias. Davi correu na direção dele."),
      escolha("davi", "De quem era a espada que Davi usou no fim da luta?", ["Golias", "Saul", "Jônatas", "Eliabe"], "1 Samuel 17:50 e 51. Davi não tinha espada. Usou a do próprio inimigo."),
    ],
  ], {
    nomes: ["O menor da casa", "O desafio do gigante", "Funda e fé"],
    falas: [
      ["Oi, eu sou Davi! Eu era o caçula de oito irmãos, e o meu trabalho era cuidar das ovelhas.", "Um dia, um profeta chegou à nossa cidade. Ninguém pensou em me chamar, mas Deus pensou."],
      ["Eu tocava harpa no palácio e voltava para o rebanho. Então veio a guerra contra os filisteus.", "Do lado deles havia um homem enorme. Do nosso lado, só silêncio. Vamos ver como fui parar lá?"],
      ["Todo mundo olhava para o tamanho do gigante. Eu pensava no tamanho do meu Deus.", "Saul me achou novo demais para lutar. Eu tinha alguns motivos para discordar. Vem comigo!"],
    ],
  }),
  capitulo(402, "Amigo e fugitivo", "Anos de fuga antes do trono", "🏹", ["1 Samuel"], [
    [
      escolha("davi", "O que Jônatas, filho do rei, deu a Davi quando fizeram um pacto?", ["Sua capa e suas armas", "Um rebanho de ovelhas", "Um cavalo do palácio", "Uma casa em Gibeá"], "1 Samuel 18:3 e 4. Eram as roupas e as armas do príncipe. Jônatas não teve ciúme do amigo."),
      escolha("davi", "Por que Saul se irritou com a canção das mulheres?", ["Davi recebeu mais elogios", "Ela falava mal de Israel", "Ela esqueceu o nome de Saul", "Davi tinha escrito a letra"], "1 Samuel 18:7 a 9. Elas cantavam milhares para Saul e dez milhares para Davi. A inveja começou ali."),
      fato("davi", "Mical, esposa de Davi, ajudou o pai dela a prendê-lo.", false, "1 Samuel 19:11 a 13. Ela avisou Davi, desceu o marido pela janela e pôs uma estátua na cama para ganhar tempo."),
      onde("davi", "Davi escapou de casa à noite e foi buscar abrigo", ["Em Ramá, com Samuel", "Em Belém, com o pai", "Em Hebrom, com Joabe", "Em Jericó, com Natã"], "1 Samuel 19:18. Na hora do aperto, ele procurou o profeta que o tinha ungido."),
      quem("davi", "há apenas um passo entre mim e a morte", ["Davi", "Jônatas", "Saul", "Samuel"], "1 Samuel 20:3. Jônatas custou a crer que o pai faria isso, mas ouviu o amigo e se ofereceu para ajudar."),
    ],
    [
      escolha("davi", "Com fome, Davi pediu comida em Nobe. O que ele recebeu?", ["Pão sagrado", "Mel silvestre", "Carne assada", "Figos secos"], "1 Samuel 21:6. Era o pão que ficava diante do Senhor. Jesus lembrou desse dia em Mateus 12:3 e 4."),
      escolha("davi", "Como Davi escapou ao ser reconhecido pelos filisteus?", ["Fingiu que estava louco", "Subornou os guardas com ouro", "Lutou contra a guarda do rei", "Se escondeu entre os cestos"], "1 Samuel 21:12 a 15. Ele riscou as portas e babou na barba. O rei não quis um louco por perto."),
      pares("davi", "Ligue cada um ao que fez nos dias da fuga:", [["Aimeleque", "Deu comida a Davi"], ["Doegue", "Denunciou o sacerdote"], ["Abiatar", "Escapou e correu para Davi"], ["Gade", "Mandou Davi voltar a Judá"]], "1 Samuel 21 e 22. A denúncia terminou em tragédia em Nobe, e Davi assumiu a sua parte na culpa."),
      fato("davi", "Jônatas foi até Davi no deserto para dar coragem ao amigo.", true, "1 Samuel 23:16 e 17. Ele disse que Davi seria o rei, mesmo sendo ele o filho de Saul."),
      lacuna("davi", "Tu és mais ___ do que eu, pois me recompensaste com bem", "1 Samuel 24:17", ["justo", "forte", "rico", "velho"], "1 Samuel 24:16 e 17. Saul chorou ao ver que Davi teve a chance de matá-lo em En-Gedi e não quis."),
    ],
    [
      misterio("davi", ["Meu marido era rico e grosseiro.", "Carreguei jumentos com pão, vinho e figos.", "Meu conselho impediu Davi de se vingar."], ["Abigail", "Mical", "Ainoã", "Rizpa"], "1 Samuel 25:18 a 33. Nabal insultou Davi, e ela evitou uma tragédia com coragem e boas palavras."),
      escolha("davi", "O que Davi tirou do lado de Saul enquanto ele dormia?", ["A lança e a bilha de água", "O arco e o saco de flechas", "A coroa e o manto real", "A espada e o escudo"], "1 Samuel 26:12. Ele levou a prova de que esteve ali e não fez mal a Saul. Era a segunda vez que o poupava."),
      montar("davi", "quem pode estender a mão contra o ungido do Senhor", "1 Samuel 26:9", ["dormiu", "tempestade"], "1 Samuel 26:9. Davi sabia que seria rei, mas não quis tomar o trono à força. Esperou o tempo de Deus."),
      escolha("davi", "Ziclague foi queimada, e as famílias, levadas. O que os homens falaram em fazer?", ["Apedrejar Davi", "Pedir ajuda a Saul", "Fugir para o Egito", "Reconstruir os muros"], "1 Samuel 30:6. Foi um dos piores dias da vida dele. Mesmo assim, Davi se fortaleceu no Senhor."),
      fato("davi", "Davi não dividiu nada com os homens cansados que ficaram para trás.", false, "1 Samuel 30:21 a 25. Alguns queriam isso, mas Davi disse que quem guarda a bagagem recebe a mesma parte."),
    ],
  ], {
    nomes: ["Amigo de verdade", "Escondido no deserto", "Vingança ou confiança"],
    falas: [
      ["Depois do gigante, ganhei um grande amigo e também um grande inimigo. Os dois moravam no mesmo palácio.", "Aprendi que a inveja de um rei é perigosa e que um amigo fiel vale muito."],
      ["Passei anos correndo de um lado para outro. Já tinha sido ungido, mas vivia em cavernas.", "Gente endividada e aflita veio ficar comigo. Fiz coisas de que não me orgulho para sobreviver."],
      ["Nem sempre fui paciente. Uma vez peguei a espada por causa de um insulto.", "Deus usou pessoas para me segurar. E, quando perdi tudo, foi nele que achei força."],
    ],
  }),
  capitulo(403, "O rei", "O trono, a arca e a promessa", "👑", ["2 Samuel"], [
    [
      lacuna("davi", "Saul e Jônatas, tão queridos e amáveis na sua vida, também na sua ___ não se separaram", "2 Samuel 1:23", ["morte", "guerra", "fuga", "casa"], "2 Samuel 1:23. Davi compôs uma lamentação. Ele chorou pelo amigo e também pelo rei que o perseguiu."),
      onde("davi", "Os homens de Judá ungiram Davi como rei deles", ["Em Hebrom", "Em Belém", "Em Gilgal", "Em Jericó"], "2 Samuel 2:1 a 4. Antes de se mudar, Davi perguntou a Deus para onde devia ir."),
      fato("davi", "Foi Davi quem mandou matar Abner, o general da casa de Saul.", false, "2 Samuel 3:26 a 37. Joabe fez isso sem Davi saber, para vingar o irmão. O rei chorou e jejuou por Abner."),
      numero("davi", "Quantos anos Davi reinou ao todo?", ["7 anos", "20 anos", "33 anos", "40 anos"], 3, "2 Samuel 5:4 e 5. Ele tinha 30 anos quando começou. Primeiro reinou só sobre Judá, depois sobre todo o Israel."),
      escolha("davi", "Que povo morava em Jerusalém antes de Davi conquistá-la?", ["Os jebuseus", "Os filisteus", "Os amonitas", "Os moabitas"], "2 Samuel 5:6 e 7. Eles zombaram, dizendo que até cegos e coxos barrariam Davi. Ele tomou a fortaleza."),
    ],
    [
      escolha("davi", "A arca ficou três meses com a família de Obede-Edom. O que houve com eles?", ["Foram abençoados por Deus", "Ficaram todos doentes", "Fugiram com medo da arca", "Perderam a colheita do ano"], "2 Samuel 6:9 a 12. Davi estava com medo da arca. Ao saber da bênção, foi buscá-la com alegria."),
      escolha("davi", "O que Davi fez enquanto a arca subia para Jerusalém?", ["Dançou com todas as forças", "Ficou calado e de luto", "Carregou a arca sozinho", "Assistiu da janela do palácio"], "2 Samuel 6:14. Vestido com um éfode de linho, ele saltava diante do Senhor. A festa era para Deus."),
      misterio("davi", ["Sou filha do rei Saul.", "Ajudei Davi a escapar à noite, contra a vontade do meu pai.", "Anos depois, senti desprezo por ele em um dia de festa."], ["Mical", "Merabe", "Abigail", "Bate-Seba"], "2 Samuel 6:16 a 22. Ela achou que Davi se rebaixou. Ele respondeu que tinha feito aquilo diante do Senhor."),
      fato("davi", "Davi quis fazer uma casa para Deus, e Deus prometeu fazer casa para Davi.", true, "2 Samuel 7:11 a 16. Aqui, casa quer dizer família: um reino firmado para sempre. Lucas 1:32 liga isso a Jesus."),
      montar("davi", "não há Deus senão tu só", "2 Samuel 7:22", ["cedro", "ontem"], "2 Samuel 7:18 a 22. Depois de ouvir a promessa, Davi sentou diante do Senhor e perguntou: quem sou eu?"),
    ],
    [
      escolha("davi", "Já rei, por que Davi procurou alguém da família de Saul?", ["Por amor a Jônatas", "Para se vingar deles", "Para cobrar uma dívida", "Por medo de uma revolta"], "2 Samuel 9:1. Os dois tinham feito uma aliança que valia também para os filhos."),
      quem("davi", "Que é o teu servo, para teres olhado para um cão morto tal como eu?", ["Mefibosete", "Ziba", "Joabe", "Hanum"], "2 Samuel 9:8. Coxo desde os cinco anos e neto de Saul, ele se via sem valor. Davi o tratou com bondade."),
      escolha("davi", "O que Davi deu a Mefibosete, além das terras de Saul?", ["Um lugar à mesa do rei", "O comando do exército", "O cargo de sacerdote", "Uma escolta de cavaleiros"], "2 Samuel 9:7 a 13. Ele passou a comer sempre com o rei, como um dos filhos."),
      fato("davi", "Os homens que Davi enviou para consolar os amonitas foram recebidos com festa.", false, "2 Samuel 10:2 a 5. Foram tratados como espiões e humilhados. Davi deixou que ficassem em Jericó até a barba crescer."),
      pares("davi", "Ligue cada um a quem ele era:", [["Mefibosete", "Filho de Jônatas"], ["Ziba", "Servo da casa de Saul"], ["Joabe", "Chefe do exército de Davi"], ["Hanum", "Rei dos amonitas"]], "2 Samuel 8 a 10. Davi teve muitos aliados e muitos conflitos ao mesmo tempo."),
    ],
  ], {
    nomes: ["O caminho até o trono", "A arca e a promessa", "Bondade de rei"],
    falas: [
      ["Esperei anos pelo trono. Quando a notícia da batalha chegou, eu rasguei as minhas roupas e chorei.", "Virar rei de todo o povo ainda levou tempo. Houve guerra entre irmãos. Vem ver."],
      ["Eu queria a arca de Deus perto de nós. Na primeira tentativa, deu tudo errado, e eu tive medo.", "Depois quis dar um presente a Deus. A resposta dele me deixou sem palavras."],
      ["Quando a paz chegou, comecei a pensar na família do rei que veio antes de mim.", "Usar o poder para fazer o bem é uma das melhores coisas de ser rei. Mas nem todos entendem a bondade."],
    ],
  }),
  capitulo(404, "Queda e perdão", "O pior erro e a volta para Deus", "💔", ["2 Samuel", "Salmos"], [
    [
      onde("davi", "O exército saiu para a guerra, mas Davi ficou", ["Em Jerusalém", "Em Hebrom", "Em Belém", "Em Jericó"], "2 Samuel 11:1. Era o tempo em que os reis saíam à guerra. Davi mandou Joabe e ficou em casa."),
      escolha("davi", "Por que Urias não quis dormir na própria casa?", ["Seus colegas dormiam em tendas", "Ele estava com raiva da esposa", "Ele tinha medo de ladrões", "Joabe mandou que ele voltasse logo"], "2 Samuel 11:11. Urias foi leal aos companheiros. A honra dele deixa o erro do rei ainda mais claro."),
      escolha("davi", "Quem levou a Joabe a carta que ordenava a morte de Urias?", ["O próprio Urias", "O profeta Natã", "O sacerdote Zadoque", "Um servo do palácio"], "2 Samuel 11:14 e 15. Urias levou a ordem sem saber o que ela dizia. Davi usou o poder para esconder o pecado."),
      mito("davi", "A Bíblia põe em Bate-Seba a culpa pelo que aconteceu.", false, "2 Samuel 11:27. O texto diz que o que Davi fez desagradou ao Senhor. O rei mandou buscá-la, e a culpa é dele."),
      lacuna("davi", "Vive o Senhor, que digno de ___ é o homem que fez isso.", "2 Samuel 12:5", ["morte", "honra", "perdão", "elogio"], "2 Samuel 12:5. Davi julgou o homem da história de Natã sem perceber que falava de si mesmo."),
    ],
    [
      escolha("davi", "O que Davi fez quando Natã apontou o seu pecado?", ["Confessou sem dar desculpas", "Mandou prender o profeta", "Pôs a culpa no general Joabe", "Disse que o rei podia tudo"], "2 Samuel 12:13. Um rei podia calar um profeta. Davi preferiu admitir que pecou contra o Senhor."),
      fato("davi", "Como foi perdoado, Davi não sofreu nenhuma consequência.", false, "2 Samuel 12:10 a 14. O perdão foi real, mas a família dele viveu anos de dor e violência."),
      lacuna("davi", "lava-me, e ficarei mais alvo do que a ___", "Salmos 51:7", ["neve", "areia", "lua", "nuvem"], "Salmos 51:7. O título do salmo conta que Davi o escreveu depois que Natã falou com ele."),
      montar("davi", "Restitui-me a alegria da tua salvação", "Salmos 51:12", ["trono", "perdi"], "Salmos 51:12. O pecado escondido tinha levado embora a alegria. Davi pediu que Deus a devolvesse."),
      escolha("davi", "Segundo o Salmo 51, o que Deus não despreza?", ["Um coração quebrantado", "Um presente muito caro", "Uma oração bem comprida", "Um jejum de muitos dias"], "Salmos 51:17. Davi podia oferecer muitos animais, mas entendeu que Deus queria arrependimento sincero."),
    ],
    [
      numero("davi", "Quantos anos Absalão morou em Jerusalém sem ver o rosto do pai?", ["1 ano", "2 anos", "5 anos", "7 anos"], 1, "2 Samuel 14:24 a 33. Davi deixou o filho voltar do exílio, mas não quis recebê-lo. Absalão até pôs fogo em um campo para ser ouvido."),
      escolha("davi", "Como Absalão ganhou o coração do povo?", ["Prometendo julgar com justiça", "Vencendo uma guerra sozinho", "Baixando os impostos do reino", "Dando pão nos dias de fome"], "2 Samuel 15:2 a 6. Ele ficava no caminho da porta, dizia que o rei não ouvia ninguém e beijava quem chegava."),
      fato("davi", "Simei atirou pedras em Davi, e o rei mandou matá-lo na mesma hora.", false, "2 Samuel 16:5 a 12. Abisai queria matá-lo, mas Davi não deixou. Preferiu entregar aquela humilhação a Deus."),
      ordem("davi", "Coloque a revolta de Absalão em ordem:", ["Absalão ficou preso em um carvalho", "Davi saiu de Jerusalém chorando", "Davi lamentou a morte do filho", "Absalão se declarou rei em Hebrom"], [3, 1, 0, 2], "2 Samuel 15 a 18. Davi venceu a guerra, mas não comemorou. Ele queria ter morrido no lugar do filho."),
      quem("davi", "não oferecerei ao Senhor meu Deus holocaustos que não me custem nada", ["Davi", "Araúna", "Gade", "Joabe"], "2 Samuel 24:24. Araúna quis dar tudo de graça para o altar, mas o rei fez questão de pagar."),
    ],
  ], {
    nomes: ["Um rei no erro", "Arrependimento", "Dor em família"],
    falas: [
      ["Esta parte da minha história é difícil de contar. Eu tinha poder e usei esse poder para o mal.", "A Bíblia não esconde o que fiz. Um homem bom morreu por minha causa."],
      ["Deus mandou alguém me dizer a verdade. Doeu, mas foi o começo da cura.", "O que eu senti virou uma oração que muita gente ainda faz. Vamos ler juntos?"],
      ["O perdão me trouxe de volta para Deus, mas a minha casa ficou ferida.", "O meu próprio filho se levantou contra mim. Foi a vitória mais triste da minha vida."],
    ],
  }),
  capitulo(405, "Os salmos de Davi", "Orações que viraram canções", "🎶", ["Salmos", "Mateus", "Atos"], [
    [
      escolha("davi", "No Salmo 19, quem proclama a glória de Deus sem usar palavras?", ["Os céus", "Os reis", "Os mares", "Os montes"], "Salmos 19:1 a 4. Não se ouve voz, mas a mensagem chega a toda a terra."),
      lacuna("davi", "unges com óleo a minha cabeça, o meu cálice ___.", "Salmos 23:5", ["transborda", "enferruja", "balança", "esvazia"], "Salmos 23:5. No meio do salmo, o pastor vira um anfitrião que recebe Davi com fartura, na frente dos inimigos."),
      escolha("davi", "No Salmo 27, qual é a única coisa que Davi pediu e buscou?", ["Morar na casa do Senhor", "Vencer todos os inimigos", "Ter muitos anos de reinado", "Ver o fim de todas as guerras"], "Salmos 27:4. Mesmo cercado de inimigos, o maior desejo dele era estar perto de Deus."),
      montar("davi", "não te esqueças de nenhum dos seus benefícios", "Salmos 103:2", ["ovelha", "ontem"], "Salmos 103:2. Davi fala com a própria alma. A lista começa logo depois, com o perdão."),
      fato("davi", "O Salmo 103 compara Deus a um pai que tem compaixão dos filhos.", true, "Salmos 103:13 e 14. Deus conhece a nossa fraqueza e lembra que somos pó."),
    ],
    [
      pares("davi", "Ligue cada salmo à história contada no título dele:", [["Salmo 3", "Fugia do filho Absalão"], ["Salmo 34", "Fingiu estar louco"], ["Salmo 51", "Visita de Natã"], ["Salmo 57", "Escondido na caverna"]], "Salmos 3, 34, 51 e 57. Alguns salmos trazem no título o momento da vida de Davi ligado à oração."),
      escolha("davi", "No Salmo 32, o que Davi sentiu enquanto calava o seu pecado?", ["Os ossos se consumiam", "O sono ficava mais leve", "A coragem crescia por dentro", "A voz ficava mais forte"], "Salmos 32:3 a 5. O peso só foi embora quando ele confessou e foi perdoado."),
      lacuna("davi", "___, e vede que o Senhor é bom", "Salmos 34:8", ["Provai", "Correi", "Calai", "Fugi"], "Salmos 34:8. Davi convida a experimentar, como quem oferece comida boa a um amigo."),
      fato("davi", "No Salmo 139, Davi diz que a escuridão pode escondê-lo de Deus.", false, "Salmos 139:11 e 12. Para Deus, a noite brilha como o dia. Não há lugar longe demais dele."),
      escolha("davi", "O que Davi pede a Deus no fim do Salmo 139?", ["Que examine o coração dele", "Que aumente o tamanho do reino", "Que dê a ele um novo palácio", "Que faça o sol parar"], "Salmos 139:23 e 24. Ele quer que Deus mostre o que está errado e o guie pelo caminho eterno."),
    ],
    [
      escolha("davi", "Na cruz, Jesus clamou: Deus meu, por que me desamparaste? De que salmo é a frase?", ["Salmo 22", "Salmo 23", "Salmo 51", "Salmo 103"], "Mateus 27:46. É o primeiro versículo de um salmo que começa em dor e termina em louvor."),
      lacuna("davi", "Repartem entre si as minhas ___, e sobre a minha túnica lançam sortes.", "Salmos 22:18", ["vestes", "terras", "ovelhas", "moedas"], "Salmos 22:18. João 19:24 conta que os soldados fizeram isso ao pé da cruz e cita este verso."),
      fato("davi", "Jesus citou um salmo em que Davi chama o Cristo de Senhor.", true, "Mateus 22:41 a 46. É o Salmo 110. Jesus perguntou como ele podia ser filho e Senhor de Davi, e ninguém respondeu."),
      quem("davi", "seja-me permitido dizer-vos livremente acerca do patriarca Davi, que ele morreu e foi sepultado", ["Pedro", "Paulo", "Estêvão", "Filipe"], "Atos 2:29. No dia de Pentecostes, ele explicou que o Salmo 16 falava da ressurreição de Cristo."),
      escolha("davi", "Em Atos 4, a igreja orou com o Salmo 2. O que tinha acabado de acontecer?", ["Pedro e João foram ameaçados", "Paulo chegou preso a Roma", "Estêvão morreu apedrejado", "O templo foi destruído pelo fogo"], "Atos 4:21 a 29. Eles citaram o salmo como palavras de Davi e pediram coragem para continuar falando."),
    ],
  ], {
    nomes: ["Canções para todo dia", "Canções com história", "Salmos e Jesus"],
    falas: [
      ["Eu cantava para Deus no campo, no palácio e na fuga. Muitas dessas orações estão no livro de Salmos.", "Tem canção para agradecer, para pedir ajuda e para lembrar. Escolha uma e cante comigo!"],
      ["Nem todo salmo nasceu em dia bom. Escrevi com medo, com culpa e até escondido.", "Aprendi que posso contar tudo a Deus, porque ele já me conhece por inteiro."],
      ["Mil anos depois de mim, as minhas canções estavam na boca de Jesus e dos primeiros cristãos.", "Eles viram nelas algo muito maior do que a minha vida. Esta etapa é para quem gosta de desafio!"],
    ],
  }),
];
