import type { Capitulo } from "@/types";
import { fato, mito, escolha, onde, quem, numero, misterio, lacuna, montar, pares, ordem, capitulo } from "../atalhos";

// Apocalipse 1 a 11. Só o que o texto diz e as ligações dele com o Antigo Testamento, sem escolher linha de interpretação.
export const apocalipseA: Capitulo[] = [
  capitulo(701, "A visão em Patmos", "A voz, a figura e o recado", "🏝️", ["Apocalipse"], [
    [
      ordem("joao", "Por quem a revelação passou até chegar às igrejas? Coloque em ordem:", ["João", "Deus", "O anjo", "Jesus Cristo"], [1, 3, 2, 0], "Apocalipse 1:1. Deus deu a revelação a Jesus, que a enviou a João por meio do seu anjo. O livro começa dizendo de onde veio."),
      fato("joao", "A abertura do livro chama de feliz quem lê, quem ouve e quem guarda o que está escrito nele.", true, "Apocalipse 1:3. É a primeira das bem-aventuranças do livro. Guardar aqui é obedecer, não só ter curiosidade."),
      lacuna("joao", "Àquele que nos ama, e pelo seu ___ nos libertou dos nossos pecados", "Apocalipse 1:5", ["sangue", "trono", "anjo", "livro"], "Apocalipse 1:5. Antes de qualquer visão, o livro lembra o amor de Jesus e a morte dele por nós."),
      escolha("joao", "Como João se apresenta aos leitores?", ["Irmão e companheiro na aflição", "Chefe das igrejas da Ásia", "Profeta maior que os outros", "Mestre de todos os anciãos"], "Apocalipse 1:9. João não se coloca acima de ninguém. Ele sofre e persevera junto com os leitores."),
      onde("joao", "João ouviu uma grande voz, como de trombeta. De onde ela vinha?", ["De trás dele", "Do fundo do mar", "De dentro do templo", "Do alto de um monte"], "Apocalipse 1:10 a 12. Ele precisou se virar para ver quem falava. No Sinai, em Êxodo 19:16, também houve um som forte de buzina."),
    ],
    [
      escolha("joao", "Quando João se virou para a voz, o que ele viu primeiro?", ["Sete candeeiros de ouro", "Quatro cavalos correndo", "Um livro bem selado", "Vinte e quatro anciãos"], "Apocalipse 1:12 e 13. Só depois ele descreve quem estava no meio dos candeeiros."),
      pares("joao", "Ligue cada parte da figura gloriosa à comparação que João fez:", [["Cabelos", "Lã branca e neve"], ["Olhos", "Chama de fogo"], ["Voz", "Muitas águas"], ["Rosto", "Sol na sua força"]], "Apocalipse 1:14 a 16. João repete a palavra como, porque procura comparações para algo grande demais."),
      fato("joao", "A espada de dois gumes que João viu estava presa na cintura da figura.", false, "Apocalipse 1:16. A espada saía da boca. Em 2:16 Jesus fala da espada da minha boca: a força está na palavra dele."),
      misterio("joao", ["Vi quatro grandes animais subirem do mar.", "Vi um como filho de homem vir com as nuvens.", "João usou palavras da minha visão em Apocalipse 1."], ["Daniel", "Ezequiel", "Isaías", "Jeremias"], "Daniel 7:3, 9 e 13. João junta duas imagens de lá: o como filho de homem e o cabelo como lã, que em Daniel é do ancião de dias."),
      escolha("joao", "João caiu como morto aos pés da figura. O que ela fez?", ["Pôs a mão direita sobre ele", "Tocou a boca dele com brasa", "Mandou um anjo levantá-lo", "Esperou João se levantar só"], "Apocalipse 1:17. Junto com a mão veio um não temas. Em Daniel 10:10 e 12, o profeta também é tocado e ouve a mesma coisa."),
    ],
    [
      escolha("joao", "Apocalipse 1:7 fala daquele que foi traspassado. Qual profeta já tinha usado essa imagem?", ["Zacarias", "Ageu", "Jonas", "Obadias"], "Zacarias 12:10. Lá o povo olha para aquele a quem traspassou e chora. Apocalipse 1:7 junta isso às nuvens de Daniel 7:13."),
      fato("joao", "No livro de Isaías, é o próprio Deus quem diz ser o primeiro e o último.", true, "Isaías 44:6. Em Apocalipse 1:17 e 18, quem usa esse título é aquele que foi morto e agora vive."),
      montar("joao", "estou vivo para todo o sempre", "Apocalipse 1:18", ["candeeiro", "trombeta"], "Apocalipse 1:18. Ele também diz que foi morto e que tem as chaves da morte. Quem fala já passou por ela e venceu.", ["para todo o sempre estou vivo", "vivo estou para todo o sempre", "para todo o sempre vivo estou"]),
      lacuna("joao", "Escreve, pois, as coisas que tens visto, e as que ___, e as que depois destas hão de suceder.", "Apocalipse 1:19", ["são", "sonhaste", "perdeste", "pediste"], "Apocalipse 1:19. A ordem de escrever já tinha sido dada em 1:11. Agora ela é repetida com mais detalhes."),
      escolha("joao", "O próprio texto explica dois símbolos no fim do capítulo. O que as sete estrelas representam?", ["Os anjos das igrejas", "Os reis da terra", "Os dias da criação", "As cartas de João"], "Apocalipse 1:20. Os candeeiros são as próprias igrejas. Por isso é tão bonito Jesus aparecer andando no meio deles, em 2:1."),
    ],
  ], {
    nomes: ["A ilha e a voz", "O que João viu", "Ecos dos profetas"],
    falas: [
      ["Eu sou João. Fui parar na ilha de Patmos por causa da palavra de Deus e do testemunho de Jesus.", "Foi aqui que recebi um recado grande demais para guardar só comigo. Vem ver como tudo começou."],
      ["Quando me virei, faltaram palavras. Tive que comparar tudo com coisas que eu conhecia.", "Repare nas comparações. Muitas já estavam nos profetas antigos."],
      ["Quem conhece os profetas lê a minha visão com outros olhos. Quase tudo tem raiz no Antigo Testamento.", "Agora vamos mais fundo. Alguns símbolos o próprio texto explica, e outros a gente encontra nos profetas."],
    ],
  }),
  capitulo(702, "As sete cartas", "Elogio, alerta e promessa", "✉️", ["Apocalipse"], [
    [
      escolha("joao", "O que a igreja de Éfeso fez com quem dizia ser apóstolo e não era?", ["Pôs à prova e achou a mentira", "Recebeu e deu a eles um cargo", "Seguiu o ensino sem perguntar", "Fugiu da cidade por medo deles"], "Apocalipse 2:2. Jesus elogia esse cuidado com a verdade, e também o trabalho e a perseverança de Éfeso."),
      lacuna("joao", "Tenho, porém, contra ti que deixaste o teu primeiro ___.", "Apocalipse 2:4", ["amor", "templo", "rei", "nome"], "Apocalipse 2:4 e 5. Dá para trabalhar muito e amar pouco. O remédio tem três passos: lembrar, arrepender-se e voltar a praticar."),
      fato("joao", "A promessa feita a Éfeso fala de uma árvore que também aparece no Éden.", true, "Apocalipse 2:7. É a árvore da vida. Em Gênesis 3:24 o caminho até ela foi fechado. Aqui o vencedor recebe o direito de comer dela."),
      escolha("joao", "O que Jesus disse sobre a pobreza da igreja de Esmirna?", ["Que, mesmo pobre, ela era rica", "Que era castigo pelos pecados", "Que ela devia pedir a Éfeso", "Que o dinheiro logo chegaria"], "Apocalipse 2:9. Jesus conhece a dor da igreja e enxerga nela uma riqueza que os outros não viam."),
      misterio("joao", ["Sou lembrado na carta a Pérgamo.", "Jesus me chamou de minha fiel testemunha.", "Fui morto na cidade onde a igreja vivia."], ["Antipas", "Estêvão", "Demas", "Silas"], "Apocalipse 2:13. Fiel testemunha é também um título do próprio Jesus, em 1:5. Que honra para alguém citado só uma vez na Bíblia."),
    ],
    [
      escolha("joao", "A carta a Pérgamo cita Balaão. O que ele tinha ensinado, segundo a carta?", ["A pôr tropeços diante de Israel", "A derrubar os muros de Jericó", "A cobrar por cada sacrifício", "A esconder a arca dos filisteus"], "Apocalipse 2:14. Em Números 31:16, foi por conselho de Balaão que o povo pecou. O perigo em Pérgamo vinha de dentro."),
      fato("joao", "Jesus disse que as obras de Tiatira tinham diminuído com o tempo.", false, "Apocalipse 2:19. As últimas obras eram mais numerosas que as primeiras. O problema de Tiatira era tolerar um ensino falso, em 2:20."),
      montar("joao", "o que tendes, retende-o até que eu venha", "Apocalipse 2:25", ["cavalo", "sete"], "Apocalipse 2:24 e 25. É a palavra para os que não seguiram o ensino falso em Tiatira: nenhuma carga nova, só segurar firme.", ["até que eu venha, o que tendes, retende-o"]),
      lacuna("joao", "Conheço as tuas obras; tens nome de que vives, e estás ___.", "Apocalipse 3:1", ["morto", "rico", "longe", "preso"], "Apocalipse 3:1. Sardes tinha boa fama, mas Jesus olha além da fama. Mesmo assim, em 3:4, ele lembra os que ficaram fiéis ali."),
      escolha("joao", "Se Sardes não vigiasse, como Jesus disse que viria?", ["Como um ladrão", "Como um leão", "Como um pastor", "Como um trovão"], "Apocalipse 3:3. A comparação fala da surpresa: eles não saberiam a hora. Jesus já tinha usado essa figura em Mateus 24:43."),
    ],
    [
      escolha("joao", "Filadélfia ouve falar da chave de Davi, que abre e ninguém fecha. De qual livro vem essa imagem?", ["Isaías", "Êxodo", "Daniel", "Rute"], "Isaías 22:22. Lá a chave da casa de Davi é dada a Eliaquim, servo do rei. Em Apocalipse 3:7, quem tem a chave é Jesus."),
      escolha("joao", "Laodiceia dizia que nada lhe faltava. Além de ouro e vestes brancas, o que Jesus aconselhou a comprar?", ["Colírio", "Incenso", "Azeite", "Trigo"], "Apocalipse 3:17 e 18. Cada remédio responde a uma falta: ouro para o pobre, roupa para o nu e colírio para o cego."),
      lacuna("joao", "Quem tem ouvidos, ouça o que o ___ diz às igrejas.", "Apocalipse 3:22", ["Espírito", "ancião", "profeta", "povo"], "Apocalipse 3:22. A frase aparece nas sete cartas. Cada carta tem um destino, mas o recado é para as igrejas, no plural."),
      mito("joao", "Todas as sete igrejas levaram uma bronca de Jesus.", false, "Apocalipse 2:8 a 11 e 3:7 a 13. Esmirna e Filadélfia não recebem repreensão. Uma era pobre e a outra tinha pouca força."),
      pares("joao", "Ligue cada igreja à promessa para quem vencer:", [["Pérgamo", "Maná escondido"], ["Tiatira", "Estrela da manhã"], ["Filadélfia", "Ser coluna no templo"], ["Laodiceia", "Sentar no trono com Jesus"]], "Apocalipse 2:17, 2:28, 3:12 e 3:21. As sete cartas têm uma promessa para quem vencer. O maná lembra o deserto, em Êxodo 16."),
    ],
  ], {
    nomes: ["Éfeso, Esmirna e Pérgamo", "De Pérgamo a Sardes", "Portas e promessas"],
    falas: [
      ["Recebi a ordem de escrever para sete igrejas de verdade, com nome, problemas e gente querida.", "Jesus conhecia cada uma por dentro. Leia as cartas como quem abre a própria correspondência."],
      ["Nem todo perigo vem de fora. Às vezes ele entra pela porta da frente e se senta no meio de nós.", "Nestas cartas, preste atenção no que Jesus vê e as outras pessoas não percebem."],
      ["As cartas seguem quase o mesmo desenho: quem fala, o que ele conhece, o que ele pede e o que promete.", "Compare uma com a outra. As diferenças ensinam tanto quanto as repetições."],
    ],
  }),
  capitulo(703, "O trono e o Cordeiro", "O livro que ninguém abria", "👑", ["Apocalipse"], [
    [
      escolha("joao", "Depois das cartas, o que João viu aberto no céu?", ["Uma porta", "Um poço", "Uma tenda", "Um túmulo"], "Apocalipse 4:1. Filadélfia tinha ouvido falar de uma porta aberta, em 3:8. Agora João vê uma no céu e é chamado a subir."),
      fato("joao", "João descreveu em detalhes o rosto de quem estava sentado no trono.", false, "Apocalipse 4:3. Ele só compara a aparência com pedras preciosas, jaspe e sárdio. O texto guarda respeito e não desenha Deus."),
      escolha("joao", "O que havia ao redor do trono, parecido com uma esmeralda?", ["Um arco-íris", "Um muro alto", "Um rio calmo", "Um jardim"], "Apocalipse 4:3. Em Ezequiel 1:28, o brilho ao redor da glória do Senhor também parece o arco que surge no dia de chuva."),
      numero("joao", "Quantos anciãos com coroas de ouro estavam ao redor do trono?", ["7 anciãos", "10 anciãos", "12 anciãos", "24 anciãos"], 3, "Apocalipse 4:4. Eles vestiam branco e tinham tronos também. O texto não explica quem são, só mostra o que fazem: adoram."),
      onde("joao", "João viu algo como um mar de vidro, claro como cristal. Onde ele estava?", ["Diante do trono", "Em volta de Patmos", "Debaixo da terra", "Atrás dos candeeiros"], "Apocalipse 4:6. Em Ezequiel 1:22 e 26, também há algo com brilho de cristal logo abaixo do trono."),
    ],
    [
      pares("joao", "A visão de João lembra visões antigas. Ligue cada profeta ao que ele viu:", [["Isaías", "Serafins e uma brasa viva"], ["Ezequiel", "Seres com quatro rostos"], ["Daniel", "Ancião de dias num trono"], ["Zacarias", "Castiçal e duas oliveiras"]], "Isaías 6:2 a 6, Ezequiel 1:5 e 6, Daniel 7:9 e Zacarias 4:2 e 3. João conhecia essas páginas, e a visão dele conversa com elas."),
      numero("joao", "Quantas asas tinha cada ser vivente que João viu?", ["4 asas", "6 asas", "8 asas", "12 asas"], 1, "Apocalipse 4:8. São seis, como os serafins de Isaías 6:2 e 3, que também cantam três vezes santo. Em Ezequiel 1:6 eram quatro."),
      escolha("joao", "Enquanto adoravam, o que os anciãos faziam com as próprias coroas?", ["Lançavam diante do trono", "Entregavam aos anjos", "Trocavam por harpas", "Davam aos seres viventes"], "Apocalipse 4:10 e 11. Largar a coroa é dizer com um gesto que toda a honra é de Deus, que criou todas as coisas."),
      escolha("joao", "Por que João chorou muito diante do livro selado?", ["Ninguém era digno de abri-lo", "Ele não sabia ler aquela língua", "O livro trazia o nome dele", "Um anjo rasgou as páginas"], "Apocalipse 5:3 e 4. Procuraram no céu, na terra e debaixo da terra. O choro mostra o quanto aquele livro importava."),
      quem("joao", "Não chores; eis que o Leão da tribo de Judá, a raiz de Davi, venceu", ["Um dos anciãos", "Um anjo forte", "Um dos seres viventes", "Uma voz do altar"], "Apocalipse 5:5. O Leão lembra a bênção de Judá em Gênesis 49:9. A raiz lembra Isaías 11:10, que fala da raiz de Jessé, pai de Davi."),
    ],
    [
      escolha("joao", "João ouviu falar de um Leão e, ao olhar, viu um Cordeiro. Como ele estava?", ["Em pé, como tendo sido morto", "Deitado, ao lado de um leão", "Amarrado, em cima do altar", "Sentado, com uma coroa de ouro"], "Apocalipse 5:6. O Leão venceu sendo Cordeiro. As marcas da morte estão ali, mas ele está em pé. Compare com Isaías 53:7."),
      lacuna("joao", "taças de ouro cheias de incenso, que são as ___ dos santos", "Apocalipse 5:8", ["orações", "lágrimas", "ofertas", "roupas"], "Apocalipse 5:8. O próprio texto explica o símbolo. As orações dos santos voltam a aparecer com incenso em 8:3 e 4."),
      montar("joao", "com o teu sangue compraste para Deus", "Apocalipse 5:9", ["selos", "chorava"], "Apocalipse 5:9. O cântico novo diz por que o Cordeiro é digno: ele deu a vida por gente de toda tribo, língua, povo e nação.", ["compraste para Deus com o teu sangue", "compraste com o teu sangue para Deus", "para Deus compraste com o teu sangue", "com o teu sangue para Deus compraste", "para Deus com o teu sangue compraste"]),
      fato("joao", "O cântico novo fala de reino e sacerdotes, algo que Deus já tinha dito a Israel no Sinai.", true, "Êxodo 19:6. Israel ouviu que seria reino sacerdotal. Em Apocalipse 5:9 e 10, isso é dito de pessoas de todas as nações."),
      ordem("joao", "O louvor vai crescendo em Apocalipse 5. Coloque em ordem:", ["Toda criatura louva", "Os anciãos cantam com harpas", "Os seres viventes dizem amém", "Milhares de anjos louvam"], [1, 3, 0, 2], "Apocalipse 5:8 a 14. O louvor começa perto do trono e se abre em círculos até alcançar toda a criação."),
    ],
  ], {
    nomes: ["A sala do trono", "O livro selado", "Digno é o Cordeiro"],
    falas: [
      ["As igrejas sofriam na terra. Então Deus me deixou olhar para o centro de tudo.", "Antes de falar do que assusta, a visão mostra quem está no trono. Guarde bem essa ordem."],
      ["Isaías, Ezequiel e Daniel já tinham visto o trono. Eu li esses livros a vida toda e, de repente, estava lá.", "Só que havia um livro fechado, e aquilo me tirou o chão. Venha ver."],
      ["Me falaram de um Leão, e eu enxuguei os olhos para olhar. O que vi mudou tudo.", "Este é o coração da visão. Leia devagar e repare em quem canta, por que canta e quem vai entrando no coro."],
    ],
  }),
  capitulo(704, "Os selos e as trombetas", "Do primeiro selo à última trombeta", "🎺", ["Apocalipse"], [
    [
      pares("joao", "Ligue cada cavalo dos primeiros selos ao que João viu com o cavaleiro:", [["Cavalo branco", "Arco e coroa"], ["Cavalo vermelho", "Grande espada"], ["Cavalo preto", "Balança"], ["Cavalo amarelo", "O nome Morte"]], "Apocalipse 6:2 a 8. Zacarias também viu cavalos de várias cores, em 1:8 e 6:1 a 3. É o Cordeiro quem abre cada selo."),
      escolha("joao", "No quinto selo, o que perguntavam os que morreram por causa da palavra de Deus?", ["Até quando esperar por justiça", "Por que Deus não os conhecia", "Quem tinha aberto os selos", "Onde estavam os cavaleiros"], "Apocalipse 6:9 a 11. Até quando também é o grito de Salmos 13:1. Eles recebem vestes brancas e ouvem que descansem mais um pouco."),
      onde("joao", "No sexto selo, reis, ricos, escravos e livres correm para se esconder. Onde?", ["Nas cavernas", "Nos navios", "No templo", "Nos celeiros"], "Apocalipse 6:15 e 16. Diante de Deus, posição e dinheiro não protegem. O pedido para os montes caírem já está em Oseias 10:8."),
      fato("joao", "Entre o sexto e o sétimo selo, João viu uma multidão de todas as nações, que ninguém podia contar.", true, "Apocalipse 7:9. O capítulo 6 termina perguntando quem poderá subsistir. O capítulo 7 mostra gente em pé diante do trono."),
      lacuna("joao", "porque o ___ que está no meio, diante do trono, os apascentará", "Apocalipse 7:17", ["Cordeiro", "ancião", "cavaleiro", "profeta"], "Apocalipse 7:17. Que virada: o Cordeiro é o pastor. Guiar às águas e enxugar as lágrimas são promessas de Isaías 49:10 e 25:8."),
    ],
    [
      escolha("joao", "O que aconteceu no céu quando o sétimo selo foi aberto?", ["Fez-se silêncio", "Caiu uma chuva", "Subiu um cântico", "Surgiu um cavalo"], "Apocalipse 8:1 a 4. Durou quase meia hora. Logo depois, a fumaça do incenso sobe a Deus com as orações dos santos."),
      pares("joao", "Ligue cada trombeta ao que ela atinge:", [["Primeira", "Árvores e erva verde"], ["Segunda", "Mar e navios"], ["Terceira", "Rios e fontes"], ["Quarta", "Sol, lua e estrelas"]], "Apocalipse 8:7 a 12. Saraiva com fogo, água em sangue e escuridão lembram as pragas do Egito, em Êxodo 7, 9 e 10."),
      numero("joao", "Nas quatro primeiras trombetas, uma mesma medida se repete. Que parte é atingida?", ["A quinta parte", "A quarta parte", "A terça parte", "A metade"], 2, "Apocalipse 8:7 a 12. No quarto selo, em 6:8, era a quarta parte. A medida cresce, mas ainda não é o todo."),
      misterio("joao", ["Escrevi sobre gafanhotos que devoraram tudo.", "Falei de invasores com aparência de cavalos.", "A quinta trombeta lembra as minhas imagens."], ["Joel", "Jonas", "Ageu", "Malaquias"], "Joel 1:4 a 6 e 2:4 e 5. Apocalipse 9:7 a 9 também fala de aparência de cavalos, dentes de leão e barulho de carros."),
      escolha("joao", "Depois da sexta trombeta, como reagiram os que sobreviveram?", ["Não se arrependeram", "Pediram perdão a Deus", "Quebraram os seus ídolos", "Foram adorar no templo"], "Apocalipse 9:20 e 21. Continuaram com ídolos que não veem, não ouvem e não andam. Lembra o Faraó, que endurecia depois das pragas."),
    ],
    [
      fato("joao", "João escreveu para as igrejas o que os sete trovões tinham falado.", false, "Apocalipse 10:4. Uma voz do céu mandou selar e não escrever. O livro mesmo avisa que nem tudo nos foi contado."),
      escolha("joao", "João comeu o livrinho da mão do anjo. O que ele sentiu?", ["Doce na boca, amargo no ventre", "Amargo na boca, doce no ventre", "Doce na boca, doce no ventre", "Amargo na boca, amargo no ventre"], "Apocalipse 10:10 e 11. Ezequiel também comeu um rolo doce como mel, em 3:3. Depois disso, os dois são enviados a falar."),
      pares("joao", "As duas testemunhas lembram cenas antigas. Ligue cada imagem à cena:", [["Céu sem chuva", "Elias diante de Acabe"], ["Água em sangue", "Moisés no Egito"], ["Duas oliveiras", "Visão de Zacarias"], ["Mortos ficam de pé", "Visão de Ezequiel"]], "Apocalipse 11:4 a 11. Compare com 1 Reis 17:1, Êxodo 7:20, Zacarias 4:3 e Ezequiel 37:10. O texto não diz o nome das testemunhas."),
      montar("joao", "e ele reinará pelos séculos dos séculos", "Apocalipse 11:15", ["trovões", "comeu"], "Apocalipse 11:15. As vozes do céu dizem que o reino do mundo passou a ser do Senhor. O sétimo selo trouxe silêncio. A sétima trombeta traz louvor.", ["e pelos séculos dos séculos ele reinará", "pelos séculos dos séculos e ele reinará"]),
      escolha("joao", "No fim do capítulo 11, o santuário do céu se abre. O que João viu nele?", ["A arca do pacto", "O livrinho aberto", "A vara de Arão", "O trono de Davi"], "Apocalipse 11:19. Vêm junto relâmpagos, vozes e trovões. Eles já tinham aparecido em 4:5 e 8:5 e lembram o Sinai, em Êxodo 19:16."),
    ],
  ], {
    nomes: ["Os selos se abrem", "As trombetas soam", "O livrinho e as testemunhas"],
    falas: [
      ["O livro que me fez chorar começou a ser aberto. Vi coisas duras, mas sabia em que mãos ele estava.", "Não se perca nos detalhes. No meio de tudo, Deus cuida dos seus."],
      ["Depois dos selos, vieram sete anjos com sete trombetas. Quem conhece o Êxodo vai achar algumas cenas familiares.", "Observe também como as pessoas respondem ao que acontece."],
      ["Antes da última trombeta houve uma pausa. Recebi uma tarefa estranha, como outro profeta antes de mim.", "Aqui há ecos das histórias de Elias, Moisés, Zacarias e Ezequiel. Vamos com calma."],
    ],
  }),
];
