import type { Capitulo } from "@/types";
import { fato, mito, escolha, onde, quem, numero, misterio, lacuna, montar, pares, ordem, capitulo } from "../atalhos";

export const livrosB: Capitulo[] = [
  capitulo(605, "Naum, Habacuque e Sofonias", "Três vozes em tempos difíceis", "🏰", ["Naum", "Habacuque", "Sofonias"], [
    [
      escolha("profeta", "O livro de Naum é uma mensagem sobre qual cidade?", ["Nínive", "Babilônia", "Samaria", "Damasco"], "Naum 1:1. É a mesma cidade que tinha se arrependido no tempo de Jonas. A violência voltou, e Naum anuncia a queda dela."),
      lacuna("profeta", "O Senhor é bom, uma ___ no dia da angústia", "Naum 1:7", ["fortaleza", "lâmpada", "montanha", "semente"], "Naum 1:7. No meio de um livro duro, Naum lembra que Deus conhece quem confia nele."),
      misterio("profeta", ["Vi violência e injustiça por todo lado.", "Meu livro começa com uma queixa a Deus.", "Perguntei até quando eu clamaria sem ser ouvido."], ["Habacuque", "Naum", "Sofonias", "Jonas"], "Habacuque 1:1 a 3. Em vez de pregar ao povo, ele leva as suas dúvidas direto a Deus."),
      escolha("profeta", "Em que época Sofonias profetizou?", ["No reinado de Josias, em Judá", "No tempo de Moisés, no deserto", "No reinado de Saul, em Israel", "No tempo dos juízes, em Siló"], "Sofonias 1:1. Josias começou a reinar com oito anos e procurou fazer o que era certo diante de Deus."),
      fato("profeta", "O livro de Sofonias começa com um aviso duro e termina com uma promessa de alegria.", true, "Sofonias 1:2 e 3:14. O livro vai do juízo contra o pecado até o convite para Jerusalém cantar."),
    ],
    [
      escolha("profeta", "Naum compara os príncipes de Nínive a gafanhotos. Por quê?", ["Eles somem quando o sol aparece", "Eles cantam durante a noite toda", "Eles pulam os muros da cidade", "Eles servem de alimento ao povo"], "Naum 3:17. Os chefes pareciam muitos e fortes, mas ninguém saberia onde achá-los na hora do perigo."),
      fato("profeta", "Naum diz que os outros povos iam chorar ao saber da queda de Nínive.", false, "Naum 3:19. Eles iam bater palmas. O próprio texto dá o motivo: a maldade de Nínive tinha atingido todo mundo."),
      escolha("profeta", "Habacuque reclamou da injustiça. Que resposta de Deus o deixou ainda mais confuso?", ["Os caldeus viriam como castigo", "Um rei novo traria paz imediata", "O Egito protegeria Jerusalém", "O povo voltaria para o deserto"], "Habacuque 1:6 e 13. Caldeus são os babilônios. O profeta não entendia como Deus usaria um povo ainda mais violento."),
      onde("profeta", "Onde Habacuque diz que ficaria para esperar a resposta de Deus?", ["Numa torre de vigia", "Na beira de um rio", "Dentro de uma cova", "Na porta do palácio"], "Habacuque 2:1. Como um guarda atento, ele fez a pergunta difícil e ficou esperando a resposta."),
      montar("profeta", "como as águas cobrem o mar", "Habacuque 2:14", ["fogem", "peixes"], "Habacuque 2:14. É assim, por inteiro, que a terra se encherá do conhecimento da glória do Senhor.", ["como cobrem o mar as águas"]),
    ],
    [
      lacuna("profeta", "mas o justo pela sua ___ viverá", "Habacuque 2:4", ["fé", "sabedoria", "coragem", "riqueza"], "Habacuque 2:4. A frase contrasta com o soberbo. Séculos depois, Paulo a citou em Romanos 1:17."),
      escolha("profeta", "Habacuque imagina a figueira sem flor e o curral sem gado. O que ele decide fazer?", ["Alegrar-se em Deus mesmo assim", "Mudar-se para uma terra mais rica", "Calar-se até a colheita voltar", "Vender o que restou do rebanho"], "Habacuque 3:17 e 18. O livro começa com queixa e termina com confiança, antes de qualquer situação mudar."),
      escolha("profeta", "Em Sofonias, que cidade dizia no coração: Eu sou, e fora de mim não há outra?", ["Nínive", "Gaza", "Jerusalém", "Asquelom"], "Sofonias 2:13 a 15. A cidade que se achava única viraria abrigo de animais do campo."),
      pares("profeta", "Sofonias critica os líderes de Jerusalém. Ligue cada grupo ao que ele diz:", [["Oficiais", "São leões que rugem"], ["Juízes", "São lobos da tarde"], ["Profetas", "São levianos"], ["Sacerdotes", "Profanam o santuário"]], "Sofonias 3:3 e 4. Quem devia proteger o povo estava se aproveitando dele."),
      fato("profeta", "Sofonias descreve Deus se alegrando com júbilo por causa do seu povo.", true, "Sofonias 3:17. O mesmo livro que fala da ira mostra Deus no meio do povo, poderoso para salvar e cheio de amor."),
    ],
  ], {
    nomes: ["Três profetas", "Perguntas difíceis", "Confiar mesmo assim"],
    falas: [
      ["Naum, Habacuque e Sofonias são livros de só três capítulos cada um, quase no fim do Antigo Testamento.", "Eles falaram há cerca de 2.600 anos, com impérios cruéis por perto e muita coisa errada dentro de casa."],
      ["A Assíria espalhava medo, e a capital dela parecia impossível de vencer. Naum viu outro final.", "Já Habacuque olhava para o próprio povo e não se conformava. Ele falou com Deus com toda a franqueza."],
      ["Habacuque ouviu a resposta e tremeu por dentro. O último capítulo do livro dele é uma oração.", "Sofonias olhou para as nações vizinhas e depois para Jerusalém. Ninguém escapou da conversa séria."],
    ],
  }),
  capitulo(606, "Ageu e Zacarias", "Mãos à obra outra vez", "🧱", ["Ageu", "Zacarias"], [
    [
      escolha("profeta", "Em que momento Ageu falou ao povo de Judá?", ["Depois do exílio na Babilônia", "Antes da entrada em Canaã", "Durante o reinado de Salomão", "Depois da ressurreição de Jesus"], "Ageu 1:1. Era o segundo ano do rei Dario, da Pérsia. Parte do povo já tinha voltado para Jerusalém."),
      escolha("profeta", "Em Ageu, que construção Deus chama de minha casa e diz que está em ruínas?", ["O templo", "A casa do governador", "O celeiro do povo", "O porto"], "Ageu 1:4 e 9. O povo dizia que ainda não era hora de construir, mas morava em casas bem acabadas."),
      fato("profeta", "O povo ouviu a mensagem de Ageu, mas ninguém quis trabalhar na obra.", false, "Ageu 1:12 a 15. O governador, o sumo sacerdote e o povo obedeceram. A obra recomeçou no mesmo mês."),
      lacuna("profeta", "Tornai-vos para mim, diz o Senhor dos exércitos, e eu me ___ para vós", "Zacarias 1:3", ["tornarei", "calarei", "esconderei", "inclinarei"], "Zacarias 1:3. O livro abre com um convite para voltar. Tornar aqui é o mesmo que voltar."),
      misterio("profeta", ["Vi um homem num cavalo vermelho entre as murtas.", "Vi também um rolo voando.", "Um anjo conversava comigo sobre as visões."], ["Zacarias", "Ageu", "Jonas", "Amós"], "Zacarias 1:8 e 9 e 5:1. Não é o pai de João Batista, que tinha o mesmo nome e viveu séculos depois."),
    ],
    [
      escolha("profeta", "Ageu diz que o salário do povo parecia ser guardado onde?", ["Num saco furado", "Num cofre trancado", "Num vaso rachado", "Numa cova funda"], "Ageu 1:6. O povo plantava, comia e se vestia, mas nada bastava. A imagem mostra um esforço que não rendia."),
      escolha("profeta", "Alguns lembravam do templo antigo e achavam o novo um nada. O que Deus prometeu em Ageu?", ["A glória do novo seria maior", "O templo antigo voltaria inteiro", "Os persas fariam outro melhor", "O rei Dario moraria no templo"], "Ageu 2:3 e 9. Deus disse para eles se esforçarem, porque estava com eles, e prometeu paz naquele lugar."),
      ordem("profeta", "Na visão de Zacarias, o sumo sacerdote Josué está diante do anjo. Coloque em ordem:", ["Mandam tirar os trajes sujos", "Josué recebe uma mitra limpa", "Satanás fica ao lado para se opor", "Satanás é repreendido"], [2, 3, 0, 1], "Zacarias 3:1 a 5. O anjo explica a troca de roupa: a culpa de Josué tinha sido tirada dele."),
      lacuna("profeta", "Não por força nem por poder, mas pelo meu ___", "Zacarias 4:6", ["Espírito", "exército", "trono", "templo"], "Zacarias 4:6. A palavra era para Zorobabel, o governador que tinha a obra do templo pela frente."),
      montar("profeta", "quem despreza o dia das coisas pequenas", "Zacarias 4:10", ["fogo", "subir"], "Zacarias 4:10. É uma pergunta. O começo da obra parecia modesto, mas Zorobabel ia terminar o que começou."),
    ],
    [
      fato("profeta", "Em Zacarias, Deus questiona se o jejum de setenta anos era mesmo para ele.", true, "Zacarias 7:5 a 10. Logo depois ele pede justiça, bondade e cuidado com a viúva, o órfão, o estrangeiro e o pobre."),
      escolha("profeta", "Que cena Zacarias descreve nas praças e ruas da Jerusalém restaurada?", ["Idosos sentados e crianças brincando", "Soldados de guarda em cada esquina", "Mercadores vendendo prata e ouro", "Cavalos e carros prontos para lutar"], "Zacarias 8:4 e 5. Envelhecer em paz e brincar na rua eram sinais de uma cidade segura depois de tanta guerra."),
      numero("profeta", "Zacarias fala de homens de várias nações segurando a roupa de um judeu para ir com ele. Quantos eram?", ["3 homens", "7 homens", "10 homens", "12 homens"], 2, "Zacarias 8:23. Eles queriam ir junto porque ouviram que Deus estava com aquele povo."),
      escolha("profeta", "O rei anunciado por Zacarias chega num jumentinho. O que ele anuncia às nações?", ["Paz", "Guerra", "Impostos", "Exílio"], "Zacarias 9:9 e 10. Os carros e o arco de guerra seriam tirados. Mateus 21:4 e 5 liga essa profecia a Jesus."),
      onde("profeta", "Zacarias recebeu trinta moedas de prata como pagamento de pastor. Onde ele as jogou?", ["Na casa do Senhor", "No rio Jordão", "No mar Morto", "Na porta da cidade"], "Zacarias 11:12 e 13. Elas foram lançadas ao oleiro. Mateus 27:3 a 10 lembra essa cena ao falar das moedas de Judas."),
    ],
  ], {
    nomes: ["Hora de recomeçar", "Visões e coragem", "O rei que vem"],
    falas: [
      ["Imagine voltar para a sua cidade depois de décadas e encontrar tudo quebrado. Foi assim em Jerusalém.", "Dois profetas apareceram quase juntos. Um falava direto ao ponto. O outro contava visões cheias de imagens."],
      ["O povo trabalhava muito e nada rendia. Ageu pediu que todos parassem para pensar no caminho que seguiam.", "Zacarias via coisas à noite e perguntava o que eram. Faça como ele: não tenha vergonha de perguntar."],
      ["O livro de Zacarias tem catorze capítulos. Na segunda metade, ele fala de um rei e de um pastor.", "Os Evangelhos voltam a esse livro mais de uma vez para contar os últimos dias de Jesus. Repare nos detalhes."],
    ],
  }),
  capitulo(607, "Malaquias", "A conversa que fecha o Antigo Testamento", "🌅", ["Malaquias"], [
    [
      escolha("profeta", "De que jeito a mensagem de Malaquias é apresentada?", ["Em perguntas e respostas", "Em parábolas de pescadores", "Em cartas para vários reis", "Em visões com animais"], "Malaquias 1:2 e 6. Deus afirma, o povo questiona e Deus responde. Isso se repete no livro inteiro."),
      montar("profeta", "Em que nos tens amado", "Malaquias 1:2", ["reis", "casa"], "Malaquias 1:2. Deus tinha acabado de dizer que amava o povo, e eles duvidaram. O livro começa com essa ferida."),
      lacuna("profeta", "O filho honra o ___, e o servo ao seu amo", "Malaquias 1:6", ["pai", "rei", "irmão", "mestre"], "Malaquias 1:6. Deus usa a vida em família para perguntar: se eu sou pai, onde está a minha honra?"),
      fato("profeta", "Malaquias cobra o povo, mas deixa os sacerdotes fora da bronca.", false, "Malaquias 1:6 e 2:1. Há um recado direto para os sacerdotes. Eles deviam ensinar o povo e fizeram muitos tropeçar."),
      escolha("profeta", "Que animais estavam sendo levados como oferta a Deus?", ["Cegos, coxos e doentes", "Leões e ursos caçados", "Só os mais gordos e fortes", "Cavalos vindos do Egito"], "Malaquias 1:8 e 13. A lei pedia animal sem defeito. Eles entregavam o que não queriam mais."),
    ],
    [
      escolha("profeta", "Para mostrar que a oferta era uma vergonha, que desafio Malaquias faz?", ["Dar o mesmo ao governador", "Comer a carne na praça", "Trocar tudo por dinheiro", "Dar o mesmo aos soldados"], "Malaquias 1:8. Se o governador não aceitaria aquele presente, por que oferecer a mesma coisa a Deus?"),
      escolha("profeta", "Muitos choravam no altar porque Deus não aceitava a oferta. Que motivo Malaquias dá?", ["Eram desleais com as esposas", "Choravam no dia errado", "Vinham de terras distantes", "Oravam em outra língua"], "Malaquias 2:13 e 14. Deus foi testemunha da aliança do casamento. O culto não apagava a deslealdade dentro de casa."),
      fato("profeta", "Em Malaquias, havia quem dissesse que Deus se agradava de quem fazia o mal.", true, "Malaquias 2:17. Eles também perguntavam onde estava o Deus do juízo. Essas palavras cansaram o Senhor."),
      lacuna("profeta", "Pois eu, o Senhor, não ___; por isso vós, ó filhos de Jacó, não sois consumidos.", "Malaquias 3:6", ["mudo", "durmo", "grito", "demoro"], "Malaquias 3:6. O povo falhava havia gerações. O que o sustentava era a constância de Deus."),
      onde("profeta", "Para onde Malaquias manda o povo levar os dízimos?", ["À casa do tesouro", "Ao palácio do rei", "À porta da cidade", "Ao monte Horebe"], "Malaquias 3:10. O texto dá o motivo: para haver mantimento na casa de Deus. Os levitas viviam dessas entregas."),
    ],
    [
      escolha("profeta", "Que frase do povo Deus considerou agressiva contra ele?", ["Inútil é servir a Deus", "O templo fica muito longe", "Queremos um rei como os outros", "Era melhor viver no Egito"], "Malaquias 3:13 a 15. Eles viam gente má prosperando e achavam que obedecer não valia a pena."),
      escolha("profeta", "Enquanto uns reclamavam, outros temiam a Deus. O que foi escrito diante dele por causa destes?", ["Um memorial", "Uma sentença", "Um cântico", "Uma nova lei"], "Malaquias 3:16 e 17. Deus prestou atenção na conversa deles e os chamou de seu tesouro particular."),
      pares("profeta", "Ligue cada um à imagem que Malaquias usa:", [["O Senhor que vem ao templo", "Fogo de fundidor"], ["Os soberbos", "Restolho, a palha seca"], ["Os que temem a Deus", "Bezerros que saltam"], ["A justiça", "Sol com cura nas asas"]], "Malaquias 3:1 e 2 e 4:1 e 2. O fogo do fundidor serve para limpar a prata, não para jogá-la fora."),
      misterio("profeta", ["Malaquias termina falando de mim.", "Deus prometeu me enviar antes do grande dia.", "Séculos antes, subi ao céu num redemoinho."], ["Elias", "Moisés", "Samuel", "Eliseu"], "Malaquias 4:5. Em Mateus 11:13 e 14, Jesus liga essa promessa a João Batista."),
      fato("profeta", "O último versículo de Malaquias fala do coração dos pais voltando para os filhos.", true, "Malaquias 4:6. E o dos filhos para os pais. Em Lucas 1:17, o anjo usa parte dessa frase ao anunciar João Batista."),
    ],
  ], {
    nomes: ["Amor posto em dúvida", "O que estava errado", "O sol vai nascer"],
    falas: [
      ["Malaquias é o último livro do Antigo Testamento. O povo estava em sua terra, mas o coração tinha esfriado.", "Ninguém tinha abandonado o culto. O problema era fazer tudo de qualquer jeito. Malaquias não deixou passar."],
      ["Malaquias entra em assuntos que doem: ofertas, casamento, dinheiro e a mania de culpar Deus.", "Ele não quer só dar bronca. No meio da conversa, Deus convida o povo a voltar para ele."],
      ["O povo tinha uma dúvida antiga: por que os maus parecem se dar bem?", "Malaquias responde olhando para a frente. Depois dele, a próxima história da nossa Bíblia já é a de Jesus."],
    ],
  }),
  capitulo(608, "As cartas curtas", "Filemom, 2 João, 3 João e Judas", "✉️", ["Filemom", "2 João", "3 João", "Judas"], [
    [
      onde("paulo", "Onde Paulo estava quando escreveu a Filemom?", ["Na prisão", "Num navio", "No templo", "No deserto"], "Filemom 1:1 e 9. Ele se apresenta como prisioneiro de Cristo Jesus e diz que já está velho."),
      fato("paulo", "A carta a Filemom também saúda a igreja que se reunia na casa dele.", true, "Filemom 1:2. A carta também cita Áfia e Arquipo. O pedido de Paulo provavelmente foi ouvido por todos."),
      escolha("paulo", "Paulo escreveu a Filemom para falar de Onésimo. O que Onésimo era de Filemom?", ["Escravo", "Filho", "Médico", "Sócio"], "Filemom 1:10 a 16. Paulo pede que ele seja recebido como irmão amado. O nome Onésimo quer dizer útil."),
      montar("paulo", "recebe-o como a mim mesmo", "Filemom 1:17", ["dívida", "longe"], "Filemom 1:17. Paulo se coloca no lugar de Onésimo e pede para ele a mesma recepção que teria.", ["como a mim mesmo recebe-o"]),
      escolha("paulo", "E se Onésimo devesse alguma coisa a Filemom? O que Paulo propôs?", ["Pagar a conta ele mesmo", "Pedir ajuda para a igreja", "Dividir o valor com Timóteo", "Esperar Onésimo trabalhar"], "Filemom 1:18 e 19. Paulo assinou a promessa de próprio punho, como quem assume a dívida de um amigo."),
    ],
    [
      escolha("paulo", "Para quem foi escrita a segunda carta de João?", ["A senhora eleita e seus filhos", "O centurião e seus soldados", "O governador e seus servos", "O sumo sacerdote e os levitas"], "2 João 1:1. Uns pensam em uma mulher e sua família, outros em uma igreja. A carta não explica."),
      montar("paulo", "que nos amemos uns aos outros", "2 João 1:5", ["casa", "tinta"], "2 João 1:5. A carta diz que esse mandamento não é novo. Ele vem desde o princípio."),
      fato("paulo", "Em 2 João, o autor diz que prefere escrever tudo a ter que fazer uma visita.", false, "2 João 1:12. É o contrário. Ele tinha muito a dizer, mas queria falar face a face, para a alegria ser completa."),
      pares("paulo", "Ligue cada pessoa ao que a terceira carta de João diz dela:", [["Gaio", "Ajuda irmãos de fora"], ["Diótrefes", "Quer sempre ser o primeiro"], ["Demétrio", "Todos falam bem dele"], ["O ancião", "Escreve a carta"]], "3 João 1:1 a 12. Uma carta de um capítulo só mostra o melhor e o pior da vida em igreja."),
      escolha("paulo", "Em 3 João, o que acontecia com quem queria receber os irmãos contra a vontade de Diótrefes?", ["Era expulso da igreja", "Pagava uma multa", "Era preso pelos romanos", "Perdia a sua casa"], "3 João 1:10. Ele também falava mal do autor da carta. O conselho a Gaio foi não imitar o mal, mas o bem."),
    ],
    [
      mito("paulo", "A carta de Judas foi escrita pelo discípulo que traiu Jesus.", false, "Judas 1:1. O autor se apresenta como servo de Jesus Cristo e irmão de Tiago. Judas era um nome comum."),
      escolha("paulo", "Judas queria escrever sobre a salvação, mas mudou de assunto. Por quê?", ["Havia gente ímpia infiltrada", "Uma fome atingiu as igrejas", "Os leitores pediram outra carta", "O templo tinha sido destruído"], "Judas 1:3 e 4. Eles torciam a graça de Deus para viver sem limites. Por isso o apelo para lutar pela fé."),
      quem("paulo", "O Senhor te repreenda", ["Miguel", "Gabriel", "Moisés", "Enoque"], "Judas 1:9. Miguel disse isso ao Diabo, na disputa pelo corpo de Moisés. Nem o arcanjo ousou julgar por conta própria."),
      misterio("paulo", ["Judas me chama de sétimo depois de Adão.", "Na carta, minha profecia fala da vinda do Senhor.", "Gênesis conta que andei com Deus."], ["Enoque", "Noé", "Abel", "Sete"], "Judas 1:14 e 15. Judas lembra a profecia para avisar que a maldade não ficaria sem resposta."),
      lacuna("paulo", "E ___ de alguns que estão na dúvida", "Judas 1:22", ["apiedai-vos", "afastai-vos", "escondei-vos", "esquecei-vos"], "Judas 1:22. A carta é dura com quem engana, mas pede compaixão com quem está inseguro na fé."),
    ],
  ], {
    nomes: ["Um pedido a Filemom", "Bilhetes de João", "O alerta de Judas"],
    falas: [
      ["Escrevi cartas longas, mas esta cabe numa página. Mandei para Filemom, meu amigo e companheiro de trabalho.", "Eu podia dar uma ordem, mas preferi pedir por amor. O caso era delicado e mexia com a vida de um homem."],
      ["Agora deixo as minhas cartas e apresento duas que levam o nome de João. São as menores da Bíblia.", "Elas falam de verdade, de amor e de abrir a porta de casa. E avisam que nem todo visitante traz boa mensagem."],
      ["Esta outra carta também não é minha. É de Judas, um dos últimos livros da Bíblia, logo antes do Apocalipse.", "Ela tem só 25 versículos e lembra histórias antigas para acordar a igreja. Leia com calma e atenção."],
    ],
  }),
];
