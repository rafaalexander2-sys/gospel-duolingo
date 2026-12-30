import type { Capitulo } from "@/types";
import { fato, mito, escolha, onde, quem, numero, misterio, lacuna, montar, pares, ordem, capitulo } from "../atalhos";

export const osDoze: Capitulo[] = [
  capitulo(301, "Pedro", "Da rede ao pastoreio", "🎣", ["Mateus", "Marcos", "Lucas", "João", "Atos", "1 Pedro"], [
    [
      fato("pedro", "Jesus curou a sogra de Pedro, que estava de cama com febre.", true, "Marcos 1:30 e 31. Jesus a tomou pela mão e a levantou. Logo depois ela já estava servindo a todos."),
      escolha("pedro", "Depois de uma noite sem peixe, a rede encheu. O que Pedro fez?", ["Caiu aos pés de Jesus", "Correu para vender os peixes", "Pediu mais uma pesca", "Dividiu tudo com os vizinhos"], "Lucas 5:5 a 8. Ele se sentiu pequeno diante de Jesus e disse que era um homem pecador."),
      escolha("pedro", "O que os discípulos pensaram ao ver Jesus andando sobre o mar?", ["Que era um fantasma", "Que era o profeta Elias", "Que era um pescador perdido", "Que era um soldado romano"], "Mateus 14:26 e 27. Eles gritaram de medo, e Jesus logo falou com eles para acalmar todo mundo."),
      lacuna("pedro", "Homem de pouca ___, por que duvidaste?", "Mateus 14:31", ["fé", "força", "sorte", "paciência"], "Mateus 14:31. Jesus disse isso enquanto já segurava Pedro. A mão veio antes da pergunta."),
      mito("pedro", "Assim que reconheceu Jesus como o Cristo, Pedro aceitou que ele teria de sofrer.", false, "Mateus 16:21 a 23. Pedro chegou a repreender Jesus por falar em sofrimento e morte, e levou uma correção bem dura."),
    ],
    [
      montar("pedro", "Tu tens as palavras da vida eterna", "João 6:68", ["contra", "ouro"], "João 6:68. Muitos tinham ido embora, e Jesus perguntou se os doze também queriam ir. Esta foi a resposta de Pedro.", ["as palavras da vida eterna Tu tens"]),
      numero("pedro", "Pedro perguntou se bastava perdoar o irmão até quantas vezes?", ["3 vezes", "5 vezes", "7 vezes", "12 vezes"], 2, "Mateus 18:21 e 22. Pedro achou que sete já era muito. Jesus respondeu: até setenta vezes sete."),
      fato("pedro", "Na última ceia, Pedro primeiro se recusou a deixar Jesus lavar os pés dele.", true, "João 13:8 e 9. Quando Jesus explicou, Pedro foi para o outro extremo e pediu que lavasse também as mãos e a cabeça."),
      escolha("pedro", "Segundo Mateus, o que fez o pessoal do pátio ter certeza de que Pedro era do grupo de Jesus?", ["O jeito de falar", "A roupa de pescador", "A espada na cintura", "O cheiro de peixe"], "Mateus 26:73. Pedro era da Galileia, e a fala dele o denunciou. Em seguida ele negou pela terceira vez."),
      escolha("pedro", "Por que Pedro ficou triste na conversa com Jesus na praia?", ["Ouviu a mesma pergunta três vezes", "Perdeu a rede cheia de peixes no mar", "Soube que Jesus não o perdoaria", "Foi mandado de volta para a pesca"], "João 21:17. Três vezes ele tinha negado, e três vezes pôde dizer que amava Jesus. Em cada uma recebeu a tarefa de cuidar das ovelhas."),
    ],
    [
      ordem("pedro", "Coloque em ordem o que Pedro viveu no livro de Atos:", ["Escapou da prisão de Herodes", "Curou o homem na porta do templo", "Entrou na casa de Cornélio", "Pregou no dia de Pentecostes"], [3, 1, 2, 0], "Atos 2 a 12. O homem que teve medo de uma criada passou a falar de Jesus diante de multidões e autoridades."),
      escolha("pedro", "Como os apóstolos saíram do tribunal depois de serem açoitados?", ["Alegres por sofrer por Jesus", "Decididos a deixar Jerusalém", "Com raiva dos guardas do templo", "Convencidos a parar de ensinar"], "Atos 5:40 a 42. Receberam ordem de se calar, mas continuaram ensinando todos os dias, no templo e nas casas."),
      escolha("pedro", "O que Pedro entendeu com a visão do lençol cheio de animais?", ["Não chamar ninguém de impuro", "Nunca mais comer carne", "Guardar comida para a fome", "Ficar longe dos estrangeiros"], "Atos 10:28. A visão parecia falar de comida, mas preparou Pedro para entrar na casa de Cornélio, que não era judeu."),
      misterio("pedro", ["Sou criada na casa da mãe de João Marcos.", "Reconheci a voz de Pedro no portão.", "Fiquei tão alegre que corri e não abri."], ["Rode", "Dorcas", "Lídia", "Priscila"], "Atos 12:13 a 16. Lá dentro oravam por Pedro, mas disseram que ela estava louca quando contou que ele tinha chegado."),
      lacuna("pedro", "lançando sobre ele toda a vossa ___, porque ele tem cuidado de vós.", "1 Pedro 5:7", ["ansiedade", "riqueza", "alegria", "sabedoria"], "1 Pedro 5:7. Quem escreve isso já tinha gritado por socorro no meio do mar e sido segurado."),
    ],
  ], {
    nomes: ["Largando a rede", "Queda e recomeço", "Coragem nova"],
    falas: [
      ["Oi, eu sou Pedro. Eu vivia de pescar no mar da Galileia, até o dia em que Jesus entrou no meu barco.", "Eu falava antes de pensar, e às vezes afundava por isso. Vem ver como foram os primeiros passos."],
      ["Eu prometi que nunca abandonaria Jesus. Falei com toda a certeza do mundo.", "Naquela noite fria, no pátio, descobri que eu não era tão forte assim. Mas a história não acabou ali."],
      ["Depois que o Espírito Santo desceu, eu já não conseguia ficar calado.", "Teve prisão, portão fechado e uma visão que virou minha cabeça. No fim, escrevi cartas para animar quem sofria."],
    ],
  }),
  capitulo(302, "André e Filipe", "Eles levavam gente até Jesus", "🤝", ["João", "Atos"], [
    [
      escolha("andre", "Antes de seguir Jesus, André era discípulo de quem?", ["João Batista", "Nicodemos", "Gamaliel", "Caifás"], "João 1:35 a 40. João apontou para Jesus e disse que ele era o Cordeiro de Deus. André ouviu e foi atrás."),
      escolha("andre", "Depois de passar o dia com Jesus, quem André foi procurar primeiro?", ["O irmão dele", "O pai dele", "Um sacerdote", "Um vizinho"], "João 1:41 e 42. Ele levou Simão até Jesus, e ali Simão recebeu o nome de Pedro."),
      lacuna("andre", "Havemos achado o ___", "João 1:41", ["Messias", "caminho", "tesouro", "profeta"], "João 1:41. Messias quer dizer Cristo, o ungido que o povo esperava. André resumiu tudo em uma frase."),
      onde("andre", "Filipe era da mesma cidade de André e Pedro. Que cidade era essa?", ["Betsaida", "Nazaré", "Jericó", "Belém"], "João 1:44. Ficava perto do mar da Galileia. Eram conterrâneos antes de serem apóstolos."),
      fato("andre", "Quando Natanael duvidou, Filipe não discutiu: chamou o amigo para ver por si mesmo.", true, "João 1:46. Filipe disse só: vem e vê. Um convite simples abriu o caminho para Natanael conhecer Jesus."),
    ],
    [
      escolha("andre", "Por que Jesus perguntou a Filipe onde comprar pão para a multidão?", ["Para pôr Filipe à prova", "Porque não sabia o que fazer", "Para mandar o povo embora", "Porque Filipe era padeiro"], "João 6:5 e 6. Jesus já sabia o que ia fazer. A pergunta era para Filipe pensar em quem estava ao lado dele."),
      numero("andre", "Filipe fez as contas: quantos denários de pão ainda seriam pouco?", ["200 denários", "300 denários", "400 denários", "500 denários"], 0, "João 6:7. Um denário era mais ou menos o salário de um dia. Nem tanto dinheiro daria um pouco para cada um."),
      escolha("andre", "Quem tinha os pães e os peixes que André encontrou?", ["Um rapaz", "Uma viúva", "Um pescador", "Um soldado"], "João 6:9. Os pães eram de cevada, comida simples. O nome dele não aparece no texto."),
      fato("andre", "Ao mostrar os pães e os peixes, André já tinha certeza de que daria para todos.", false, "João 6:9. Ele mesmo perguntou o que era aquilo para tanta gente. Mesmo com dúvida, levou o pouco que achou até Jesus."),
      montar("andre", "para que nada se perca", "João 6:12", ["cestos", "povo"], "João 6:12 e 13. Depois de todos comerem, Jesus mandou recolher as sobras, e os discípulos encheram doze cestos."),
    ],
    [
      escolha("andre", "O que alguns gregos pediram a Filipe na festa da páscoa?", ["Para ver Jesus", "Para comprar pão", "Para entrar no templo", "Para falar com Pilatos"], "João 12:20 e 21. Gente de outro povo já procurava Jesus poucos dias antes da cruz."),
      ordem("andre", "Coloque em ordem o que aconteceu naquela festa:", ["André e Filipe falaram com Jesus", "Os gregos procuraram Filipe", "Jesus falou do grão de trigo", "Filipe contou a André"], [1, 3, 0, 2], "João 12:20 a 24. O grão que morre e dá muito fruto apontava para a morte de Jesus, que estava chegando."),
      quem("andre", "Senhor, mostra-nos o Pai, e isso nos basta.", ["Filipe", "Tomé", "Pedro", "Mateus"], "João 14:8. O pedido foi feito na última ceia, quando Jesus falava da casa do Pai."),
      fato("andre", "Jesus ensinou que quem o viu, viu o Pai.", true, "João 14:9. Jesus ainda perguntou como, depois de tanto tempo juntos, aquele discípulo não o conhecia."),
      mito("andre", "O Filipe que explicou Isaías ao eunuco etíope era o apóstolo, um dos doze.", false, "Atos 6:2 a 5. Aquele era outro Filipe, um dos sete escolhidos para cuidar da distribuição de comida às viúvas."),
    ],
  ], {
    nomes: ["Vem e vê", "Pouco para tantos", "Queremos entender"],
    falas: [
      ["Eu sou André. Quase sempre me apresentam como o irmão de Pedro, e tudo bem.", "Meu amigo Filipe e eu não fizemos grandes discursos. A gente gostava mesmo era de chamar pessoas."],
      ["Imagine uma multidão com fome, longe de tudo, e Jesus perguntando a Filipe sobre comida.", "Filipe pegou a calculadora da cabeça. Eu fui olhar o que havia no meio do povo."],
      ["Nos últimos dias em Jerusalém, as perguntas ficaram mais profundas.", "Filipe e eu ouvimos coisas que só fomos entender depois. Preste atenção em quem fala com quem."],
    ],
  }),
  capitulo(303, "Tiago e João", "Temperamento forte, coração mudado", "⚡", ["Mateus", "Marcos", "Lucas", "João", "Atos", "1 João"], [
    [
      escolha("joao", "O que Tiago e João faziam quando Jesus os chamou?", ["Consertavam as redes", "Vendiam peixe na praia", "Dormiam dentro do barco", "Contavam o dinheiro"], "Mateus 4:21 e 22. Era um dia comum de trabalho. Eles deixaram o barco imediatamente."),
      misterio("joao", ["Eu tinha um barco e empregados.", "Meus dois filhos saíram para seguir Jesus.", "Meus filhos se chamam Tiago e João."], ["Zebedeu", "Alfeu", "Nicodemos", "Simeão"], "Marcos 1:19 e 20. Ele ficou no barco com os empregados enquanto os filhos seguiam Jesus."),
      escolha("joao", "Que apelido Jesus deu a Tiago e João?", ["Filhos do trovão", "Filhos da luz", "Filhos do mar", "Filhos da aliança"], "Marcos 3:17. A palavra é Boanerges. O texto não explica o motivo, mas a história mostra que os dois eram intensos."),
      onde("joao", "Jesus levou só Pedro, Tiago e João quando foi levantar uma menina morta. Onde ela estava?", ["Na casa de Jairo", "No templo", "Na casa de Marta", "Na beira do mar"], "Marcos 5:22 e 37 a 42. Jairo era chefe da sinagoga. A menina tinha doze anos e saiu andando."),
      fato("joao", "Tiago e João viram Moisés e Elias conversando com Jesus no alto de um monte.", true, "Mateus 17:1 a 3. O rosto de Jesus brilhou como o sol. Pedro também estava lá e quis montar três cabanas."),
    ],
    [
      fato("joao", "João e outros discípulos proibiram um homem de agir em nome de Jesus porque ele não andava com o grupo.", true, "Marcos 9:38 a 40. Jesus não aprovou a proibição e disse que quem não é contra nós é por nós."),
      escolha("joao", "Uma aldeia samaritana não recebeu Jesus. O que Tiago e João quiseram fazer?", ["Pedir fogo do céu sobre ela", "Cobrar uma multa dos moradores", "Ficar na porta até abrirem", "Chamar os soldados romanos"], "Lucas 9:53 a 56. Jesus repreendeu os dois e simplesmente foi para outra aldeia."),
      escolha("joao", "O que Tiago e João pediram para receber na glória de Jesus?", ["Os lugares ao lado dele", "Uma casa só para a família", "Poder para julgar os reis", "Uma coroa para cada um"], "Marcos 10:35 a 37. Queriam sentar um à direita e outro à esquerda. Jesus disse que eles não sabiam o que pediam."),
      numero("joao", "Quantos discípulos ficaram indignados com esse pedido dos dois irmãos?", ["2", "5", "7", "10"], 3, "Marcos 10:41 a 43. Todos os outros. Jesus então chamou o grupo e ensinou que grande é quem serve."),
      montar("joao", "para dar a sua vida em resgate de muitos", "Marcos 10:45", ["trono", "ouro"], "Marcos 10:45. Os discípulos falavam de lugar de honra, e Jesus respondeu com o próprio exemplo de entrega.", ["para dar em resgate de muitos a sua vida"]),
    ],
    [
      escolha("joao", "O que o discípulo amado fez por Maria depois de ouvir Jesus na cruz?", ["Recebeu-a em sua casa", "Levou-a de volta a Nazaré", "Comprou um campo para ela", "Deixou-a com Lázaro e Marta"], "João 19:26 e 27. O evangelho não diz o nome desse discípulo. A tradição entende que era João."),
      ordem("joao", "Coloque em ordem a manhã da ressurreição no evangelho de João:", ["O discípulo amado entrou e creu", "Maria Madalena avisou os dois", "Pedro entrou no sepulcro", "O discípulo amado chegou à frente"], [1, 3, 2, 0], "João 20:1 a 8. Os dois correram. Um chegou primeiro e ficou olhando de fora, o outro entrou direto."),
      mito("joao", "Jesus prometeu que o discípulo amado não morreria.", false, "João 21:22 e 23. Esse boato correu entre os irmãos, e o próprio evangelho corrige: Jesus não disse isso."),
      misterio("joao", ["Vi Jesus transfigurado no monte.", "Meu irmão também era apóstolo.", "O rei Herodes mandou me matar à espada."], ["Tiago", "Pedro", "André", "Estêvão"], "Atos 12:1 e 2. Dos doze, só a morte dele e a de Judas Iscariotes são contadas no Novo Testamento."),
      lacuna("joao", "o perfeito amor lança fora o ___", "1 João 4:18", ["medo", "pecado", "orgulho", "cansaço"], "1 João 4:18 e 19. O texto continua dizendo que nós amamos porque Deus nos amou primeiro."),
    ],
  ], {
    nomes: ["Dois irmãos no barco", "Quem é o maior?", "O que ficou foi o amor"],
    falas: [
      ["Eu sou João. Já estou velho, mas lembro bem do dia em que Jesus passou pela praia.", "Meu irmão Tiago e eu não éramos nada fáceis. Mesmo assim, Jesus nos levou para perto dele."],
      ["Tenho vergonha de contar algumas destas histórias, mas elas me ensinaram muito.", "A gente andava com Jesus e ainda tinha muito a aprender sobre o jeito dele de tratar as pessoas."],
      ["Os anos passaram, mas certos dias em Jerusalém eu nunca esqueci. Teve dor, correria e espanto.", "Se você me perguntar o que aprendi com Jesus, eu escrevo uma carta inteira sobre isso."],
    ],
  }),
  capitulo(304, "Mateus e Tomé", "Muito além da fama", "📜", ["Mateus", "Marcos", "Lucas", "João"], [
    [
      onde("mateus", "Onde Mateus estava sentado quando Jesus o chamou?", ["No posto de impostos", "No mercado de peixes", "Na porta da sinagoga", "Na beira de um poço"], "Mateus 9:9. Cobrador de impostos era malvisto, posto ao lado dos pecadores. Jesus parou justamente ali."),
      fato("mateus", "Mateus pediu alguns dias para pensar antes de seguir Jesus.", false, "Mateus 9:9. Jesus disse apenas: segue-me. Ele se levantou e foi."),
      escolha("mateus", "Marcos e Lucas contam o chamado do cobrador com outro nome. Qual?", ["Levi", "Natã", "Rúben", "Silas"], "Lucas 5:27 e 28. A cena é a mesma contada em Mateus 9. Era comum uma pessoa ser conhecida por dois nomes."),
      escolha("mateus", "O que Mateus fez em casa logo depois de seguir Jesus?", ["Deu um grande banquete", "Escondeu o seu dinheiro", "Fez um jejum de três dias", "Fechou a porta aos amigos"], "Lucas 5:29. Havia muitos cobradores de impostos à mesa. Gente da antiga profissão dele pôde ficar perto de Jesus."),
      lacuna("mateus", "Não necessitam de ___ os sãos, mas sim os enfermos.", "Mateus 9:12", ["médico", "pão", "juiz", "descanso"], "Mateus 9:12 e 13. Era a resposta para quem reclamava das companhias de Jesus. Ele veio chamar pecadores."),
    ],
    [
      quem("mateus", "Por que come o vosso Mestre com publicanos e pecadores?", ["Os fariseus", "Os soldados", "Os samaritanos", "Os pescadores"], "Mateus 9:11. Eles perguntaram aos discípulos, mas quem ouviu e respondeu foi Jesus."),
      montar("mateus", "Misericórdia quero, e não sacrifícios", "Mateus 9:13", ["templo", "ouro"], "Mateus 9:13. Jesus citou o profeta Oseias. Cumprir rituais sem amar as pessoas não é o que Deus quer.", ["quero Misericórdia e não sacrifícios"]),
      fato("mateus", "Na lista dos doze apóstolos, a antiga profissão de Mateus aparece ao lado do nome dele.", true, "Mateus 10:3. O texto diz Mateus, o publicano. O passado não foi escondido, virou parte do testemunho."),
      escolha("mateus", "Por que os discípulos estranharam quando Jesus quis voltar à Judeia?", ["Lá quiseram apedrejá-lo", "Lá faltava água e comida", "A estrada estava fechada", "Lá ninguém os conhecia"], "João 11:7 e 8. O perigo era recente. Mesmo assim, Jesus decidiu ir por causa de Lázaro."),
      escolha("mateus", "O que Tomé disse quando Jesus decidiu ir até Lázaro?", ["Vamos também, para morrer com ele", "Fico aqui até vocês voltarem da viagem", "Só vou se eu puder ver um sinal", "É melhor mandar outro no lugar"], "João 11:16. Quase ninguém lembra disso. Antes de ficar conhecido pela dúvida, Tomé mostrou coragem."),
    ],
    [
      lacuna("mateus", "Senhor, não sabemos para onde vais; e como podemos saber o ___?", "João 14:5", ["caminho", "tempo", "nome", "motivo"], "João 14:5 e 6. Tomé teve a honestidade de dizer que não tinha entendido, e Jesus respondeu falando de si mesmo."),
      escolha("mateus", "O que Tomé exigiu para acreditar que Jesus tinha ressuscitado?", ["Ver e tocar as feridas", "Ouvir uma voz do céu", "Entrar no sepulcro vazio", "Falar com os dois anjos"], "João 20:25. Os outros já tinham visto Jesus. Tomé queria a própria prova, não só o relato deles."),
      numero("mateus", "Quantos dias depois Jesus apareceu de novo, com Tomé presente?", ["3 dias", "8 dias", "12 dias", "40 dias"], 1, "João 20:26. Tomé passou uma semana inteira com a dúvida, mas continuou junto do grupo."),
      mito("mateus", "A Bíblia conta que Tomé pôs o dedo nas feridas de Jesus.", false, "João 20:27 e 28. Jesus ofereceu, mas o texto não diz que ele tocou. Conta só a resposta: Senhor meu, e Deus meu!"),
      pares("mateus", "Ligue cada um ao que viveu com Jesus ressuscitado:", [["Maria Madalena", "Pensou que era o jardineiro"], ["Tomé", "Faltou no primeiro encontro"], ["Pedro", "Pulou do barco no mar"], ["Cleopas", "Andou com ele até Emaús"]], "João 20:15 e 24. A história de Pedro está em João 21:7, e a de Cleopas em Lucas 24:13 a 18. Jesus encontrou cada um de um jeito."),
    ],
  ], {
    nomes: ["Segue-me", "Fama e coragem", "Ver para crer?"],
    falas: [
      ["Eu sou Mateus. Gente da minha profissão era malvista, e ninguém esperava que um mestre falasse comigo.", "Duas palavras de Jesus mudaram a minha vida. Vem ver o que aconteceu naquele dia."],
      ["Jesus comia com quem ninguém queria por perto. Isso deu muito o que falar.", "E tem o Tomé, meu colega de grupo. Você talvez só conheça um lado dele. Vou mostrar outro."],
      ["Todo mundo fala da dúvida de Tomé. Eu prefiro lembrar que ele perguntava o que os outros calavam.", "Leia com calma o final desta história. Ela é bem mais bonita do que a fama que ele ganhou."],
    ],
  }),
  capitulo(305, "Os menos falados", "Nomes que quase ninguém lembra", "🕯️", ["Mateus", "Lucas", "João", "Atos"], [
    [
      escolha("tome", "O que Jesus elogiou em Natanael quando o viu chegar?", ["Ele não tinha falsidade", "Ele sabia toda a lei", "Ele ajudava os pobres", "Ele orava em público"], "João 1:47. Natanael tinha acabado de falar mal de Nazaré, e mesmo assim Jesus viu nele um coração sincero."),
      lacuna("tome", "Rabi, tu és o Filho de Deus, tu és rei de ___.", "João 1:49", ["Israel", "Nazaré", "Roma", "Samaria"], "João 1:48 e 49. Natanael mudou de ideia quando percebeu que Jesus já o conhecia antes da conversa."),
      onde("tome", "Natanael era da cidade do primeiro milagre de Jesus. Qual?", ["Caná", "Betânia", "Jericó", "Cafarnaum"], "João 21:2. Foi em Caná que a água virou vinho, em João 2. Depois da ressurreição, Natanael estava na pesca com Pedro."),
      mito("tome", "A Bíblia afirma que Natanael e Bartolomeu são a mesma pessoa.", false, "João 1:45. Só João fala de Natanael, e Bartolomeu só aparece nas listas dos apóstolos. Juntar os dois é uma tradição antiga."),
      fato("tome", "Entre os doze apóstolos havia dois homens chamados Tiago.", true, "Marcos 3:17 e 18. Um era filho de Zebedeu, o outro filho de Alfeu. Do segundo, a Bíblia quase só guardou o nome."),
    ],
    [
      pares("tome", "Ligue cada discípulo ao nome que o acompanha:", [["Simão", "Zelote"], ["Mateus", "Publicano"], ["Tomé", "Dídimo"], ["Judas", "Iscariotes"]], "Lucas 6:15 e 16. Mateus 10:3 e João 11:16 completam a lista. Como havia nomes repetidos, o complemento ajudava."),
      fato("tome", "Simão, o Zelote, é o mesmo Simão que Jesus chamou de Pedro.", false, "Lucas 6:14 e 15. São dois homens diferentes na mesma lista. Zelote indica alguém zeloso, e o texto não conta mais sobre ele."),
      escolha("tome", "Lucas cita Judas, filho de Tiago. Que nome aparece no lugar dele em Mateus e Marcos?", ["Tadeu", "Barsabás", "Cleopas", "Matias"], "Mateus 10:3. Por isso muitos entendem que os dois nomes são do mesmo homem. Ele não é o Judas que traiu Jesus."),
      escolha("tome", "Na última ceia, o que Judas, não o Iscariotes, quis saber de Jesus?", ["Por que não se mostrar ao mundo", "Quem se sentaria à direita dele", "Quando o templo seria destruído", "Onde eles comeriam a páscoa"], "João 14:22. É a única fala dele na Bíblia. Jesus respondeu falando de amor e obediência."),
      montar("tome", "Se alguém me amar, guardará a minha palavra", "João 14:23", ["mundo", "espada"], "João 14:23. Jesus completou dizendo que ele e o Pai viriam morar com essa pessoa.", ["guardará a minha palavra Se alguém me amar"]),
    ],
    [
      escolha("tome", "Que tarefa Judas Iscariotes tinha no grupo de Jesus?", ["Cuidava do dinheiro", "Preparava as refeições", "Escolhia as pousadas", "Guardava as espadas"], "João 12:6. O evangelho conta que ele tirava para si parte do que era colocado na bolsa."),
      fato("tome", "Quando Judas saiu da ceia, os outros discípulos entenderam logo que ele trairia Jesus.", false, "João 13:28 e 29. Alguns pensaram que ele ia comprar algo para a festa ou dar aos pobres. Ninguém percebeu."),
      escolha("tome", "Judas devolveu as moedas da traição. O que os sacerdotes fizeram com elas?", ["Compraram um campo", "Deram tudo aos pobres", "Puseram no cofre do templo", "Pagaram os guardas"], "Mateus 27:6 a 8. O campo virou cemitério para estrangeiros e ficou conhecido como Campo de Sangue."),
      lacuna("tome", "Tu, Senhor, que conheces os ___ de todos, mostra qual destes dois tens escolhido", "Atos 1:24", ["corações", "nomes", "pecados", "caminhos"], "Atos 1:23 e 24. Antes de completar o grupo dos doze, eles oraram. Reconheceram que só Deus vê por dentro."),
      misterio("tome", ["Acompanhei Jesus desde o tempo de João Batista.", "Eu e José, chamado Barsabás, fomos indicados.", "A sorte caiu sobre mim."], ["Matias", "Barnabé", "Silas", "Timóteo"], "Atos 1:21 a 26. Ele andou anos com Jesus sem que ninguém citasse o seu nome, e então passou a ser contado com os onze."),
    ],
  ], {
    nomes: ["Natanael e companhia", "Nomes parecidos", "Um lugar vazio"],
    falas: [
      ["Eu sou Tomé. Já falaram bastante de mim, então hoje quero apresentar meus colegas.", "Alguns quase não aparecem na Bíblia. Mas Jesus escolheu cada um deles, e eu andei com todos."],
      ["No nosso grupo havia nomes repetidos. Imagine a confusão na hora de chamar alguém!", "Preste atenção nos complementos dos nomes. Um colega meu até hoje é confundido com o traidor."],
      ["Esta parte ainda dói. Um de nós entregou Jesus, e ele comia na mesma mesa que a gente.", "Depois ficou um lugar vazio entre os doze. Veja como o grupo tratou disso com cuidado."],
    ],
  }),
];
