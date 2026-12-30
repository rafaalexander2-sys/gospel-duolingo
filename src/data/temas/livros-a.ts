import type { Capitulo } from "@/types";
import { fato, mito, escolha, onde, quem, numero, misterio, lacuna, montar, pares, ordem, capitulo } from "../atalhos";

export const livrosA: Capitulo[] = [
  capitulo(601, "Levítico", "Viver perto de um Deus santo", "🔥", ["Levítico"], [
    [
      escolha("profeta", "A quem Deus entrega as leis que enchem o livro de Levítico?", ["Moisés", "Josué", "Samuel", "Davi"], "Levítico 1:1 e 2. Deus chamou Moisés da tenda e mandou repassar tudo ao povo. O livro continua a história do Êxodo."),
      fato("profeta", "Quem não podia pagar uma cordeira podia levar duas rolas ou dois pombinhos.", true, "Levítico 5:7 e 11. Quem nem isso tinha levava um pouco de farinha. Ninguém ficava sem perdão por ser pobre."),
      misterio("profeta", ["Moisés me vestiu e derramou óleo na minha cabeça.", "Meus filhos serviam comigo na tenda.", "Moisés era meu irmão."], ["Arão", "Calebe", "Josué", "Eli"], "Levítico 8:6 a 13. Arão e os filhos foram separados para o sacerdócio. O óleo marcava essa consagração."),
      escolha("profeta", "Em Levítico, que motivo Deus dá para o povo ser santo?", ["Deus mesmo é santo", "O povo era numeroso", "Os vizinhos davam o exemplo", "O deserto era perigoso"], "Levítico 19:2. Essa é a ideia central do livro: o povo devia se parecer com o Deus que vivia no meio dele."),
      mito("profeta", "Levítico só fala de sacrifícios e não diz nada sobre como tratar as pessoas.", false, "Levítico 19:13 a 15. O livro manda pagar o trabalhador no dia, respeitar o surdo e o cego e julgar com justiça."),
    ],
    [
      pares("profeta", "Ligue cada oferta de Levítico ao que ela tinha de especial:", [["Holocausto", "Toda a carne ia ao fogo"], ["Oferta de cereais", "Farinha com azeite"], ["Oferta pacífica", "Refeição de gratidão"], ["Oferta pela culpa", "Devolver com um quinto a mais"]], "Levítico 1 a 7. Cada oferta tinha um propósito. Quem tinha dado prejuízo também precisava devolver o que tirou."),
      escolha("profeta", "Por que Nadabe e Abiú, filhos de Arão, morreram diante do Senhor?", ["Ofereceram fogo que Deus não ordenou", "Roubaram o ouro guardado no santuário", "Fizeram uma imagem para o povo adorar", "Abandonaram o altar para ir à guerra"], "Levítico 10:1 e 2. O texto chama de fogo estranho. Eles serviram a Deus do jeito deles, e não como ele mandou."),
      escolha("profeta", "Moisés explicou a Arão a morte dos dois filhos. Como Arão reagiu?", ["Ficou em silêncio", "Rasgou as roupas", "Foi embora do arraial", "Discutiu com Moisés"], "Levítico 10:3. Uma cena curta e pesada: o pai perdeu dois filhos no começo do sacerdócio e, naquela hora, não disse nada."),
      mito("profeta", "Como era sacerdote, Arão não precisava de oferta pelos próprios pecados.", false, "Levítico 16:6. No dia da expiação, ele oferecia um novilho por si e pela família antes de cuidar da oferta do povo."),
      onde("profeta", "No dia da expiação, para onde ia o bode vivo depois que os pecados do povo eram confessados sobre ele?", ["Para o deserto", "Para o rio Jordão", "Para o monte Sinai", "Para a casa de Arão"], "Levítico 16:21 e 22. O povo via o bode ir embora. Era um retrato dos pecados sendo levados para longe."),
    ],
    [
      escolha("profeta", "Na colheita, o que o dono do campo devia deixar para o pobre e o estrangeiro?", ["Os cantos do campo", "Os grãos já moídos", "O celeiro mais cheio", "As ovelhas mais novas"], "Levítico 19:9 e 10. As espigas caídas também ficavam. Séculos depois, Rute conseguiu comida assim, em Belém."),
      montar("profeta", "mas amarás o teu próximo como a ti mesmo", "Levítico 19:18", ["trombeta", "fugiram"], "Levítico 19:18. Jesus citou esta frase como o segundo grande mandamento, em Mateus 22:39. Ela nasceu aqui, em Levítico."),
      escolha("profeta", "Por que o povo morava em tendas de ramos na festa dos tabernáculos?", ["Para lembrar a saída do Egito", "Para vigiar a colheita à noite", "Para escapar do calor da cidade", "Para se preparar para a guerra"], "Levítico 23:42 e 43. Por sete dias, os filhos aprendiam com o corpo a história que os pais tinham vivido."),
      numero("profeta", "Em qual ano se celebrava o jubileu, com liberdade para os habitantes da terra?", ["No 7º ano", "No 12º ano", "No 50º ano", "No 70º ano"], 2, "Levítico 25:10. Cada um voltava para sua terra e sua família. Quem tinha perdido tudo ganhava um recomeço."),
      lacuna("profeta", "Também não se venderá a terra em perpetuidade, porque a terra é ___", "Levítico 25:23", ["minha", "vossa", "seca", "nova"], "Levítico 25:23. É Deus quem fala. O povo cuidava da terra, mas o dono era ele. Por isso ninguém podia ficar com ela para sempre."),
    ],
  ], {
    nomes: ["Um povo perto de Deus", "Ofertas e perdão", "Santidade na rua"],
    falas: [
      ["O nome Levítico assusta, mas a cena é simples: um povo que saiu do Egito, acampado no deserto, com a tenda de Deus no meio das barracas.", "O livro responde a uma pergunta grande: como gente que erra pode viver tão perto de Deus? Venha descobrir."],
      ["Cada oferta tinha um motivo e um jeito próprio. Nada ali era enfeite. Tudo ensinava que chegar perto de Deus é coisa séria.", "Neste trecho há alegria, há uma tragédia na família do sacerdote e há o dia mais solene do ano."],
      ["Agora Levítico sai da tenda e vai para a rua: a colheita, o salário, o vizinho, o estrangeiro, a balança.", "O calendário do povo tinha festas e até um ano em que muita coisa recomeçava. Preste atenção nos motivos."],
    ],
  }),
  capitulo(602, "Eclesiastes", "O sentido da vida debaixo do sol", "⏳", ["Eclesiastes"], [
    [
      escolha("profeta", "Como se apresenta quem fala no livro de Eclesiastes?", ["Pregador, filho de Davi", "Pastor de ovelhas em Tecoa", "Copeiro do rei da Pérsia", "Escriba que voltou do exílio"], "Eclesiastes 1:1 e 12. Ele diz que foi rei em Jerusalém. A tradição pensa em Salomão, mas o livro não traz esse nome."),
      escolha("profeta", "Que palavra o pregador usa no começo e no fim do livro para resumir a vida?", ["Vaidade", "Vitória", "Vingança", "Aliança"], "Eclesiastes 1:2 e 12:8. Aqui não é se achar bonito. A palavra hebraica lembra um sopro: passa, e ninguém segura."),
      lacuna("profeta", "e o que se tem feito, isso se tornará a fazer; nada há que seja ___ debaixo do sol.", "Eclesiastes 1:9", ["novo", "triste", "forte", "caro"], "Eclesiastes 1:9. Debaixo do sol é a expressão favorita do livro. Fala da vida vista daqui, do chão."),
      fato("profeta", "O pregador teve casas, vinhas, prata e ouro, e mesmo assim achou tudo vaidade.", true, "Eclesiastes 2:4 a 11. Ele não negou nada aos próprios olhos. Quando parou para olhar o resultado, sentiu o vazio."),
      mito("profeta", "Para Eclesiastes, sentir alegria com a comida e com o trabalho é errado.", false, "Eclesiastes 2:24. O livro diz que essa alegria vem da mão de Deus. O problema é esperar que ela dê sentido a tudo."),
    ],
    [
      pares("profeta", "Eclesiastes 3 diz que há tempo para tudo. Ligue cada tempo ao seu oposto:", [["Prantear", "Dançar"], ["Rasgar", "Coser"], ["Derribar", "Edificar"], ["Buscar", "Perder"]], "Eclesiastes 3:3 a 7. Coser é costurar, e derribar é derrubar. O poema lembra que a vida tem fases que não controlamos."),
      escolha("profeta", "Deus fez tudo formoso em seu tempo. O que mais ele pôs dentro do ser humano?", ["A ideia da eternidade", "O segredo do futuro", "A lembrança do Éden", "O domínio dos ventos"], "Eclesiastes 3:11. Sentimos que existe algo maior, mas não conseguimos ver a obra de Deus do começo ao fim."),
      escolha("profeta", "Por que o pregador diz que é melhor serem dois do que um?", ["Se um cair, o outro levanta", "Dois nunca ficam tristes", "Dois gastam menos comida", "Um pode mandar no outro"], "Eclesiastes 4:9 e 10. O pregador tinha acabado de falar de um homem sozinho, que trabalhava sem ter com quem dividir."),
      numero("profeta", "Eclesiastes fala de um cordão que não se quebra tão depressa. Quantas dobras ele tem?", ["2 dobras", "3 dobras", "7 dobras", "12 dobras"], 1, "Eclesiastes 4:12. Um fio sozinho arrebenta fácil. Trançado com outros, aguenta. É assim com quem tem companhia."),
      montar("profeta", "Quem ama o dinheiro não se fartará de dinheiro", "Eclesiastes 5:10", ["cantou", "debaixo"], "Eclesiastes 5:10. Fartar é ficar satisfeito. Dois versículos depois, o trabalhador dorme bem, e o rico perde o sono."),
    ],
    [
      escolha("profeta", "Por que o pregador acha melhor ir à casa do luto do que à do banquete?", ["Ali se vê o fim de todos", "Ali se divide a herança", "Ali os inimigos fazem as pazes", "Ali não se gasta dinheiro"], "Eclesiastes 7:2. Não é gosto pela tristeza. Quem lembra que a vida tem fim pensa melhor em como está vivendo."),
      escolha("profeta", "Um sábio pobre livrou sua pequena cidade de um grande rei. O que houve com ele depois?", ["Foi esquecido por todos", "Virou governador da cidade", "Ganhou terras como prêmio", "Foi levado preso pelo rei"], "Eclesiastes 9:14 a 16. O pregador conclui que a sabedoria vale mais do que a força, mesmo sem aplauso."),
      fato("profeta", "O pregador compara um pouco de tolice a moscas mortas que estragam o perfume.", true, "Eclesiastes 10:1. Um deslize pequeno pode manchar uma vida inteira de sabedoria e honra."),
      lacuna("profeta", "Quem observa o ___, não semeará, e o que atenta para as nuvens não segará.", "Eclesiastes 11:4", ["vento", "campo", "rei", "vizinho"], "Eclesiastes 11:4. Segar é colher. Quem espera o dia perfeito para plantar nunca começa e fica sem colheita."),
      mito("profeta", "Eclesiastes termina dizendo que tanto faz como a gente vive.", false, "Eclesiastes 12:13 e 14. A conclusão é temer a Deus e guardar seus mandamentos, porque ele vai julgar toda obra."),
    ],
  ], {
    nomes: ["A grande pergunta", "Tempo, amigos e dinheiro", "O fim do discurso"],
    falas: [
      ["Um homem sábio resolveu investigar a vida inteira: estudo, prazer, trabalho, riqueza. E contou o que achou, até o que incomodava.", "Eclesiastes é essa conversa sincera, de alguém que não finge que está tudo bem. Que tal ouvir o começo?"],
      ["O pregador percebe que a vida tem estações, e que ninguém manda no relógio.", "Depois ele olha para o trabalho, a solidão e o bolso das pessoas. Parece que escreveu ontem."],
      ["Na reta final, o pregador ensina com cenas curtas: uma cidade cercada, um frasco de perfume, um campo esperando a semente.", "Nas últimas linhas ele junta tudo e diz a que conclusão chegou. Leia com calma."],
    ],
  }),
  capitulo(603, "Oseias e Amós", "Amor ferido e justiça", "⚖️", ["Oseias", "Amós"], [
    [
      escolha("profeta", "O casamento de Oseias virou um retrato de quê?", ["Do amor de Deus por Israel", "Da amizade entre dois reis", "Da guerra contra os filisteus", "Da reconstrução do templo"], "Oseias 1:2 e 3:1. Israel tinha trocado o Senhor por outros deuses, como quem trai uma aliança de casamento."),
      fato("profeta", "Oseias e Amós falaram na época de um mesmo rei de Israel, chamado Jeroboão.", true, "Oseias 1:1 e Amós 1:1. É Jeroboão, filho de Joás. Os dois livros também citam Uzias, que era rei de Judá."),
      misterio("profeta", ["Eu cuidava de gado e de sicômoros.", "Eu não era filho de profeta.", "O Senhor me tirou do campo para falar a Israel."], ["Amós", "Oseias", "Isaías", "Daniel"], "Amós 7:14 e 15. Sicômoro é um tipo de figueira. Amós era de Tecoa, em Judá, e foi falar no reino vizinho."),
      escolha("profeta", "Que pecado de Israel Amós denuncia logo no começo da mensagem?", ["Maltratar os pobres", "Fugir das batalhas", "Demorar a fazer o templo", "Zombar do rei"], "Amós 2:6 e 7. Gente rica pisava em gente pobre e ainda ia ao culto. Esse é o grande assunto do livro de Amós."),
      lacuna("profeta", "Buscai o ___, e não o mal, para que vivais", "Amós 5:14", ["bem", "ouro", "rei", "pão"], "Amós 5:14. No livro de Amós, buscar a Deus e buscar o bem andam juntos. Um não vale sem o outro."),
    ],
    [
      escolha("profeta", "Oseias deu a um filho o nome Lo-Ami. Que recado esse nome trazia?", ["Vocês não são meu povo", "Deus vai dar a vitória", "O rei voltará em breve", "A colheita será farta"], "Oseias 1:9 e 2:23. O nome doía de ouvir. Mas Deus prometeu virar o jogo e dizer de novo: Tu és meu povo."),
      fato("profeta", "Mesmo depois da traição, Deus mandou Oseias amar outra vez.", true, "Oseias 3:1. Esse amor devia mostrar como o Senhor ama Israel, mesmo quando o povo corre atrás de outros deuses."),
      lacuna("profeta", "Porquanto semeiam o vento, hão de ceifar o ___", "Oseias 8:7", ["turbilhão", "trigo", "orvalho", "linho"], "Oseias 8:7. Ceifar é colher. O que Israel plantou com os ídolos ia voltar maior e mais forte, como tempestade."),
      escolha("profeta", "Em Oseias 11, com que imagem Deus mostra o carinho que teve por Israel?", ["Ensinar um filho a andar", "Coroar um jovem rei", "Construir uma casa forte", "Guiar um barco no mar"], "Oseias 11:1 a 4. Deus fala como pai: tomou nos braços, curou, se inclinou para dar comida. E o filho foi embora."),
      montar("profeta", "porque eu sou Deus e não homem", "Oseias 11:9", ["arado", "fugiram"], "Oseias 11:9. É o motivo que Deus dá para não destruir Efraim, nome que Oseias usa para o reino do norte."),
    ],
    [
      escolha("profeta", "Segundo Amós, por qual preço vendiam o necessitado?", ["Um par de sapatos", "Trinta moedas de prata", "Um saco de cevada", "Uma jarra de azeite"], "Amós 2:6. Uma pessoa valia menos do que quase nada. Amós repete essa acusação no capítulo 8."),
      mito("profeta", "Se o culto for bonito e cheio de música, Deus não se importa com a injustiça.", false, "Amós 5:21 a 24. Deus recusou as festas e os cânticos. O que ele queria era a justiça correndo como as águas."),
      quem("profeta", "Vai-te, ó vidente, foge para a terra de Judá, e ali come o pão, e ali profetiza", ["Amazias", "Amós", "Jeroboão", "Oseias"], "Amós 7:12 e 13. Amazias era o sacerdote de Betel, o santuário do rei. Ele queria Amós longe dali."),
      ordem("profeta", "Amós teve visões que mostravam o futuro de Israel. Coloque na ordem do livro:", ["Cesto de frutos do verão", "Gafanhotos no campo", "Prumo no meio do povo", "Fogo que consome"], [1, 3, 2, 0], "Amós 7:1 a 8:2. Nas duas primeiras, Amós pediu pelo povo e Deus suspendeu o castigo. Depois, chegou o fim."),
      escolha("profeta", "Que tipo de fome Amós anunciou para os dias que viriam?", ["De ouvir a palavra de Deus", "De pão em todas as cidades", "De carne para os sacrifícios", "De frutas nos pomares do rei"], "Amós 8:11 e 12. Israel tinha mandado os profetas se calarem. Um dia ia correr atrás dessa palavra e não achar."),
    ],
  ], {
    nomes: ["Dois profetas", "Oseias: amor que insiste", "Amós: justiça já"],
    falas: [
      ["Israel vivia uma fase de riqueza para alguns, com casas de luxo e festas. Por baixo do brilho, muita coisa estava errada.", "Deus mandou dois profetas bem diferentes: Oseias, com o coração ferido, e Amós, com voz firme. Conheça os dois."],
      ["Oseias se casou com Gômer e conheceu a dor de ser traído. A história daquela casa virou mensagem para um país inteiro.", "O livro de Oseias tem palavras duras, mas repare no que Deus sente enquanto fala."],
      ["Amós foi a Betel, onde ficava o santuário do rei, e a mensagem dele não foi bem recebida.", "Ele não usou palavras difíceis. Falou de balança falsa, de cama de marfim e de gente simples sofrendo."],
    ],
  }),
  capitulo(604, "Joel, Obadias e Miqueias", "Três livros curtos e fortes", "🌿", ["Joel", "Obadias", "Miqueias"], [
    [
      escolha("profeta", "Que desastre abre o livro de Joel?", ["Uma praga de gafanhotos", "Um terremoto em Jerusalém", "Uma enchente no Jordão", "Uma derrota contra os filisteus"], "Joel 1:4. O que um bando deixou, o outro comeu. Sobrou tão pouco que faltou até a oferta na casa do Senhor."),
      numero("profeta", "Quantos capítulos tem o livro de Obadias?", ["1 capítulo", "3 capítulos", "5 capítulos", "7 capítulos"], 0, "Obadias 1:1 a 21. São só 21 versículos. É o livro mais curto do Antigo Testamento, e dá para ler em cinco minutos."),
      escolha("profeta", "Contra qual povo Obadias fala?", ["Edom", "Egito", "Assíria", "Pérsia"], "Obadias 1:1 e 10. Edom vinha de Esaú, irmão de Jacó. Por isso Obadias trata o caso como briga entre irmãos."),
      fato("profeta", "Miqueias falou sobre Samaria e Jerusalém, as capitais de Israel e de Judá.", true, "Miqueias 1:1. Ele viveu no tempo dos reis Jotão, Acaz e Ezequias e viu problemas nos dois reinos."),
      misterio("profeta", ["Avisei líderes, sacerdotes e profetas que só pensavam em dinheiro.", "Perguntei se Deus queria milhares de carneiros.", "Perguntei: Quem é Deus semelhante a ti?"], ["Miqueias", "Joel", "Obadias", "Jonas"], "Miqueias 3:11, 6:7 e 7:18. O livro vai da denúncia ao perdão. Miqueias termina admirado com a bondade de Deus."),
    ],
    [
      lacuna("profeta", "E rasgai o vosso ___, e não as vossas vestes", "Joel 2:13", ["coração", "manto", "campo", "livro"], "Joel 2:13. Rasgar a roupa era sinal de luto. Em Joel, Deus pede uma mudança de dentro, não só a aparência."),
      ordem("profeta", "Coloque a mensagem de Joel na ordem do livro:", ["Promessa do Espírito", "A praga destrói tudo", "Promessa de fartura", "Chamado ao jejum"], [1, 3, 2, 0], "Joel 1:4 a 2:29. No meio dessa virada, Deus promete restituir até os anos que os gafanhotos comeram."),
      fato("profeta", "Em Joel, Deus promete derramar o Espírito só sobre reis e sacerdotes.", false, "Joel 2:28 e 29. A promessa inclui filhos, filhas, velhos, jovens e servos. Pedro citou esse texto em Atos 2."),
      escolha("profeta", "Em Obadias, por que Edom achava que ninguém o derrubaria?", ["Morava no alto das rochas", "Era aliado dos egípcios", "Tinha a arca da aliança", "Era protegido pelo mar"], "Obadias 1:3 e 4. O orgulho enganou Edom. Deus disse que o derrubaria até de um ninho entre as estrelas."),
      mito("profeta", "Quem só assiste à desgraça do outro, sem ajudar, não tem culpa de nada.", false, "Obadias 1:11 e 12. Edom ficou olhando com prazer a ruína de Jerusalém. Deus disse que ele era como um dos invasores."),
    ],
    [
      escolha("profeta", "Miqueias fala de gente que passava a noite planejando o mal. O que faziam de manhã?", ["Tomavam campos e casas", "Queimavam o templo", "Fugiam para o Egito", "Atacavam o palácio"], "Miqueias 2:1 e 2. Eles faziam isso porque tinham poder para fazer. Famílias perdiam a herança dos pais."),
      montar("profeta", "uma nação não levantará a espada contra outra nação", "Miqueias 4:3", ["cantaram", "azeite"], "Miqueias 4:3. No mesmo versículo, espadas viram arados e lanças viram podadeiras. Arma vira ferramenta de plantar.", ["não levantará a espada uma nação contra outra nação", "uma nação não levantará contra outra nação a espada"]),
      onde("profeta", "De qual cidade pequena Miqueias disse que sairia aquele que há de reinar em Israel?", ["Belém", "Nazaré", "Hebrom", "Jericó"], "Miqueias 5:2. Séculos depois, os mestres da lei citaram esse texto a Herodes para dizer onde o Cristo nasceria."),
      lacuna("profeta", "senão que pratiques a justiça, e ames a benevolência, e andes ___ com o teu Deus?", "Miqueias 6:8", ["humildemente", "raramente", "secretamente", "apressadamente"], "Miqueias 6:6 a 8. O povo pensava em oferecer milhares de carneiros. A resposta de Deus foi um jeito de viver."),
      escolha("profeta", "Com que imagem Miqueias descreve o perdão no fim do livro?", ["Pecados lançados no mar", "Pecados levados pelo vento", "Pecados queimados no altar", "Pecados enterrados na areia"], "Miqueias 7:18 e 19. Deus não guarda a ira para sempre, porque tem prazer em ser bondoso."),
    ],
  ], {
    nomes: ["Três livros curtos", "Joel e Obadias", "Miqueias"],
    falas: [
      ["Joel, Obadias e Miqueias cabem em poucas páginas, e muita gente passa direto por eles. Cada um falou no meio de uma crise.", "Os três dão avisos sérios, e os três apontam para um Deus que não abandona. Vamos por partes, um livro de cada vez."],
      ["Joel olha para a terra arrasada e chama todo mundo, dos velhos às crianças. Até os noivos precisam sair da festa.", "Já Obadias escreve sobre um povo parente de Israel. O que esse parente fez quando Jerusalém caiu pesa no livro inteiro."],
      ["Miqueias viu os poderosos esmagando gente simples, enquanto diziam que Deus estava do lado deles.", "Mesmo assim, ele enxergou esperança onde ninguém procurava. Aqui estão algumas das frases mais bonitas dos profetas."],
    ],
  }),
];
