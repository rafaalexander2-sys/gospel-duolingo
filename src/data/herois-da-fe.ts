import type { Capitulo, Questao } from "@/types";

// Atalhos para escrever as perguntas em uma linha. A resposta certa é sempre a primeira opção:
// o quiz embaralha na hora de mostrar.
const fato = (p: string, afirmacao: string, certo: boolean, explicacao: string): Questao =>
  ({ tipo: "fato_fake", personagem: p, afirmacao, fato: certo, explicacao });
const mito = (p: string, frase: string, certo: boolean, explicacao: string): Questao =>
  ({ tipo: "verdade_mito", personagem: p, mito: frase, fato: certo, explicacao });
const escolha = (p: string, enunciado: string, opcoes: string[], explicacao: string): Questao =>
  ({ tipo: "multipla_escolha", personagem: p, enunciado, opcoes, resposta: 0, explicacao });
const onde = (p: string, evento: string, opcoes: string[], explicacao: string): Questao =>
  ({ tipo: "onde_aconteceu", personagem: p, evento, opcoes, resposta: 0, explicacao });
const quem = (p: string, frase: string, opcoes: string[], explicacao: string): Questao =>
  ({ tipo: "quem_disse", personagem: p, frase, opcoes, resposta: 0, explicacao });
const numero = (p: string, enunciado: string, opcoes: string[], resposta: number, explicacao: string): Questao =>
  ({ tipo: "qual_numero", personagem: p, enunciado, opcoes, resposta, explicacao });
const misterio = (p: string, pistas: string[], opcoes: string[], explicacao: string): Questao =>
  ({ tipo: "personagem_misterio", personagem: p, pistas, opcoes, resposta: 0, explicacao });
const lacuna = (p: string, versiculo: string, referencia: string, opcoes: string[], explicacao: string): Questao =>
  ({ tipo: "completar_versiculo", personagem: p, versiculo, referencia, opcoes, resposta: 0, explicacao });
const montar = (p: string, versiculo: string, referencia: string, extras: string[], explicacao: string, aceitas?: string[]): Questao =>
  ({ tipo: "montar_versiculo", personagem: p, versiculo, referencia, extras, explicacao, ...(aceitas && { aceitas }) });
const pares = (p: string, enunciado: string, lista: [string, string][], explicacao: string): Questao =>
  ({ tipo: "combinar_pares", personagem: p, enunciado, pares: lista, explicacao });
const ordem = (p: string, enunciado: string, eventos: string[], ordemCorreta: number[], explicacao: string): Questao =>
  ({ tipo: "ordenar_eventos", personagem: p, enunciado, eventos, ordemCorreta, explicacao });

const capitulo = (id: number, titulo: string, subtitulo: string, icone: string, livros: string[], etapas: Questao[][]): Capitulo =>
  ({ id, titulo, subtitulo, icone, livros, perguntas: etapas.flat(), etapas });

export const heroisDaFe: Capitulo[] = [
  capitulo(201, "José", "Da cova ao palácio", "🌾", ["Gênesis"], [
    [
      escolha("jose", "O que Jacó deu a José que deixou os irmãos com ciúme?", ["Uma túnica especial", "Um anel de ouro", "Um rebanho de ovelhas", "Uma espada"], "Gênesis 37:3. A túnica mostrava que José era o filho preferido."),
      fato("jose", "José sonhou que os feixes dos irmãos se inclinavam diante do feixe dele.", true, "Gênesis 37:7. O sonho deixou os irmãos ainda mais irritados."),
      numero("jose", "Por quantas moedas de prata José foi vendido?", ["20 moedas", "30 moedas", "40 moedas", "50 moedas"], 0, "Gênesis 37:28. Foram 20 moedas. As 30 são do caso de Judas, no Novo Testamento."),
      escolha("jose", "Quem convenceu os irmãos a não matar José, mas a jogá-lo na cova?", ["Rúben", "Judá", "Benjamim", "Levi"], "Gênesis 37:21 e 22. Rúben queria voltar depois para salvá-lo. A ideia de vender foi de Judá."),
      onde("jose", "José foi levado como escravo para qual terra?", ["Egito", "Babilônia", "Assíria", "Pérsia"], "Gênesis 37:36. Lá ele foi vendido a Potifar, oficial do Faraó."),
    ],
    [
      montar("jose", "E o Senhor estava com José", "Gênesis 39:2", ["Faraó", "contra"], "Gênesis 39:2. A frase aparece quando José ainda era escravo. A presença de Deus não dependia da situação."),
      escolha("jose", "Por que José foi parar na prisão?", ["Foi acusado de um crime que não cometeu", "Roubou trigo dos celeiros do Faraó", "Tentou fugir do Egito à noite", "Brigou com um guarda do palácio"], "Gênesis 39:7 a 20. José recusou a proposta da esposa de Potifar e foi acusado do que não fez."),
      pares("jose", "Ligue cada pessoa ao que ela viveu com José:", [["Copeiro", "Sonhou com uvas"], ["Padeiro", "Sonhou com cestos"], ["Faraó", "Sonhou com vacas"], ["Potifar", "Comprou José"]], "Gênesis 39 a 41. Os sonhos abriram o caminho de José até o Faraó."),
      fato("jose", "O copeiro lembrou de José assim que saiu da prisão.", false, "Gênesis 40:23 e 41:1. Ele esqueceu, e José esperou mais dois anos inteiros."),
      numero("jose", "O sonho do Faraó anunciava quantos anos de fartura?", ["3 anos", "5 anos", "7 anos", "12 anos"], 2, "Gênesis 41:29 e 30. Sete anos de fartura seguidos de sete anos de fome."),
    ],
    [
      ordem("jose", "Coloque a vida de José em ordem:", ["Governou o Egito", "Foi vendido pelos irmãos", "Interpretou os sonhos do Faraó", "Foi preso injustamente"], [1, 3, 2, 0], "Gênesis 37 a 41. Entre a cova e o palácio passaram cerca de 13 anos."),
      quem("jose", "Vós bem intentastes mal contra mim, porém Deus o tornou em bem.", ["José", "Jacó", "Moisés", "Davi"], "Gênesis 50:20. José disse isso aos irmãos que o venderam."),
      escolha("jose", "Por que os irmãos de José foram ao Egito?", ["Para comprar alimento", "Para procurar José", "Para fugir de uma guerra", "Para pagar uma dívida"], "Gênesis 42:1 a 3. A fome chegou a Canaã, e só o Egito tinha estoque."),
      misterio("jose", ["Sou o filho mais novo de Jacó.", "Minha mãe foi Raquel.", "José escondeu uma taça de prata no meu saco."], ["Benjamim", "Rúben", "Simeão", "Efraim"], "Gênesis 44:2 e 12. José testou se os irmãos protegeriam Benjamim."),
      mito("jose", "José se vingou dos irmãos quando teve poder.", false, "Gênesis 45. Ele chorou, perdoou e trouxe a família inteira para viver perto dele."),
    ],
  ]),
  capitulo(202, "Sansão", "Força, fraqueza e recomeço", "🦁", ["Juízes"], [
    [
      escolha("sansao", "Qual povo dominava Israel na época de Sansão?", ["Filisteus", "Egípcios", "Romanos", "Babilônios"], "Juízes 13:1. Os filisteus dominaram Israel por 40 anos."),
      fato("sansao", "O nascimento de Sansão foi anunciado por um anjo.", true, "Juízes 13:3. O anjo falou primeiro com a mãe dele, que não podia ter filhos."),
      escolha("sansao", "Como nazireu, o que Sansão não podia fazer?", ["Cortar o cabelo", "Viajar para longe", "Cuidar de ovelhas", "Montar a cavalo"], "Juízes 13:5. O cabelo era sinal da consagração dele a Deus."),
      escolha("sansao", "Qual animal Sansão venceu com as próprias mãos?", ["Um leão", "Um urso", "Um lobo", "Um touro"], "Juízes 14:5 e 6. O texto diz que o Espírito do Senhor se apossou dele."),
      escolha("sansao", "O que Sansão encontrou depois dentro do corpo do leão?", ["Abelhas e mel", "Uma moeda", "Uma serpente viva", "Água"], "Juízes 14:8. Disso nasceu o enigma que ele contou na festa."),
    ],
    [
      lacuna("sansao", "Do comedor saiu comida, e ___ saiu do forte.", "Juízes 14:14", ["doçura", "força", "água", "fogo"], "Juízes 14:14. A resposta do enigma era o mel no corpo do leão."),
      escolha("sansao", "Que arma improvisada Sansão usou contra mil filisteus?", ["Uma queixada de jumento", "Um galho de oliveira", "Uma pedra", "Uma corrente"], "Juízes 15:15 e 16. Ele usou o que tinha à mão."),
      misterio("sansao", ["Morei no vale de Soreque.", "Recebi a promessa de muita prata.", "Insisti até descobrir o segredo de Sansão."], ["Dalila", "Rute", "Jezabel", "Débora"], "Juízes 16:4 a 18. Os líderes filisteus prometeram pagar pela traição."),
      mito("sansao", "Assim que acordou com o cabelo cortado, Sansão já sabia que tinha perdido a força.", false, "Juízes 16:20. Ele pensou que escaparia como das outras vezes. Não sabia que o Senhor tinha se retirado dele."),
      numero("sansao", "Quantas tranças Sansão tinha?", ["3 tranças", "7 tranças", "10 tranças", "12 tranças"], 1, "Juízes 16:13 e 19. Eram sete tranças."),
    ],
    [
      ordem("sansao", "Coloque os fatos em ordem:", ["Derrubou o templo", "Venceu o leão", "Teve o cabelo cortado", "Lutou com a queixada"], [1, 3, 2, 0], "Juízes 14 a 16."),
      escolha("sansao", "O que os filisteus fizeram depois de prender Sansão?", ["Furaram os olhos dele", "Mandaram Sansão para o Egito", "Pediram resgate", "Soltaram no deserto"], "Juízes 16:21. Depois ele foi obrigado a girar o moinho na prisão."),
      fato("sansao", "O cabelo de Sansão voltou a crescer na prisão.", true, "Juízes 16:22. O detalhe anuncia que a história ainda não tinha acabado."),
      montar("sansao", "peço-te que te lembres de mim", "Juízes 16:28", ["esqueças", "ouro"], "Juízes 16:28. No fim, Sansão reconheceu que a força vinha de Deus."),
      onde("sansao", "Onde Sansão derrubou as colunas?", ["No templo de Dagom", "No palácio de Saul", "No templo de Jerusalém", "Na muralha de Jericó"], "Juízes 16:23 a 30. Dagom era o deus dos filisteus."),
    ],
  ]),
  capitulo(203, "Samuel", "O menino que ouviu", "👂", ["1 Samuel"], [
    [
      misterio("samuel", ["Eu não podia ter filhos.", "Orei no templo em silêncio, chorando.", "Prometi entregar meu filho a Deus."], ["Ana", "Sara", "Raquel", "Noemi"], "1 Samuel 1:10 e 11. Ana foi a mãe de Samuel."),
      fato("samuel", "O sacerdote Eli achou que Ana estava bêbada enquanto ela orava.", true, "1 Samuel 1:13. Os lábios se mexiam, mas a voz não saía."),
      escolha("samuel", "Com quem Samuel foi viver ainda pequeno?", ["Com o sacerdote Eli", "Com o rei Saul", "Com o profeta Natã", "Com Davi"], "1 Samuel 1:24 a 28. Ana cumpriu a promessa que fez."),
      onde("samuel", "Em que cidade ficava o santuário onde Samuel servia?", ["Siló", "Belém", "Jericó", "Nazaré"], "1 Samuel 1:24. Jerusalém ainda não era a capital."),
      escolha("samuel", "O que a mãe de Samuel levava para ele todo ano?", ["Uma túnica pequena", "Um cordeiro", "Um cesto de pão e mel", "Uma harpa"], "1 Samuel 2:19. Ela costurava uma nova a cada ano."),
    ],
    [
      escolha("samuel", "Quando Deus chamou, quem Samuel achou que estava falando?", ["Eli", "O pai dele", "Um anjo", "Ana"], "1 Samuel 3:4 e 5. Ele correu até Eli pensando que era ele."),
      numero("samuel", "Quantas vezes Samuel correu até Eli naquela noite?", ["1 vez", "2 vezes", "3 vezes", "4 vezes"], 2, "1 Samuel 3:8. Na terceira, Eli entendeu que era Deus."),
      montar("samuel", "Fala porque o teu servo ouve", "1 Samuel 3:10", ["rei", "dorme"], "1 Samuel 3:10. Foi a resposta de Samuel no chamado seguinte."),
      quem("samuel", "Vai-te deitar, e há de ser que, se te chamar, dirás: Fala, Senhor.", ["Eli", "Ana", "Saul", "Jessé"], "1 Samuel 3:9. Eli ensinou o menino a reconhecer a voz."),
      mito("samuel", "A primeira mensagem que Samuel recebeu trazia boas notícias para a casa de Eli.", false, "1 Samuel 3:11 a 18. Era um aviso de julgamento contra a família de Eli. Samuel teve medo, mas contou tudo."),
    ],
    [
      pares("samuel", "Ligue cada pessoa ao seu papel:", [["Samuel", "Profeta que ungiu reis"], ["Saul", "Primeiro rei de Israel"], ["Jessé", "Pai de Davi"], ["Eli", "Sacerdote em Siló"]], "1 Samuel 1 a 16."),
      escolha("samuel", "O que o povo pediu a Samuel quando ele ficou velho?", ["Um rei", "Um templo", "Um exército maior", "Uma nova lei"], "1 Samuel 8:5. Queriam ser como as outras nações."),
      lacuna("samuel", "O homem vê o que está diante dos olhos, porém o Senhor olha para o ___.", "1 Samuel 16:7", ["coração", "rosto", "futuro", "passado"], "1 Samuel 16:7. Deus disse isso quando Samuel olhou para Eliabe, irmão de Davi."),
      escolha("samuel", "O que Samuel usou para ungir Davi?", ["Um chifre com azeite", "Um cálice de vinho", "Água do rio Jordão", "Uma espada"], "1 Samuel 16:13."),
      fato("samuel", "Davi estava na sala quando Samuel chegou à casa de Jessé.", false, "1 Samuel 16:11. Ele estava no campo com as ovelhas, e precisaram ir buscar."),
    ],
  ]),
  capitulo(204, "Davi", "O pastor que virou rei", "🎵", ["1 Samuel", "2 Samuel", "Salmos"], [
    [
      escolha("davi", "O que Davi fazia quando Samuel foi ungi-lo?", ["Cuidava de ovelhas", "Pescava no mar da Galileia", "Trabalhava como carpinteiro", "Era soldado"], "1 Samuel 16:11."),
      numero("davi", "Quantas pedras Davi pegou no ribeiro?", ["5 pedras", "7 pedras", "10 pedras", "12 pedras"], 0, "1 Samuel 17:40. Pegou cinco, mas usou só uma."),
      fato("davi", "Davi experimentou a armadura de Saul, mas foi enfrentar Golias sem ela.", true, "1 Samuel 17:38 a 40. Ele não estava acostumado com a armadura, tirou tudo e levou a funda e as pedras."),
      lacuna("davi", "Porém eu vou a ti em nome do ___ dos Exércitos.", "1 Samuel 17:45", ["Senhor", "Rei", "Príncipe", "Anjo"], "1 Samuel 17:45. Davi disse isso olhando para Golias."),
      escolha("davi", "Onde a pedra acertou Golias?", ["Na testa", "No peito", "No joelho", "No ombro"], "1 Samuel 17:49."),
    ],
    [
      misterio("davi", ["Sou filho do rei Saul.", "Amei Davi como a mim mesmo.", "Avisei meu amigo do perigo usando flechas."], ["Jônatas", "Absalão", "Joabe", "Natã"], "1 Samuel 18:1 e 20:20 a 22. A amizade custou caro e mesmo assim ele ficou."),
      escolha("davi", "Que instrumento Davi tocava para acalmar Saul?", ["Harpa", "Trombeta", "Tambor", "Flauta"], "1 Samuel 16:23."),
      escolha("davi", "Quando teve a chance de matar Saul na caverna, o que Davi fez?", ["Cortou a ponta do manto dele", "Levou a coroa e a espada dele", "Chamou os soldados para prendê-lo", "Fugiu sem fazer nada"], "1 Samuel 24:4 a 7. Até isso pesou na consciência dele."),
      montar("davi", "O Senhor é o meu pastor", "Salmos 23:1", ["rei", "vale"], "Salmos 23:1. Quem escreveu sabia bem o que faz um pastor."),
      onde("davi", "Que cidade Davi conquistou e transformou em capital?", ["Jerusalém", "Hebrom", "Belém", "Samaria"], "2 Samuel 5:6 a 9. Antes ele reinou sete anos e meio em Hebrom."),
    ],
    [
      ordem("davi", "Coloque a vida de Davi em ordem:", ["Tornou Jerusalém a capital", "Foi ungido por Samuel", "Fugiu de Saul", "Venceu Golias"], [1, 3, 2, 0], "1 Samuel 16 a 2 Samuel 5."),
      misterio("davi", ["Sou profeta.", "Contei ao rei a história de uma cordeirinha.", "Tive coragem de dizer: tu és este homem."], ["Natã", "Samuel", "Elias", "Isaías"], "2 Samuel 12:1 a 7. Natã confrontou Davi depois do caso com Bate-Seba."),
      lacuna("davi", "Cria em mim, ó Deus, um coração ___.", "Salmos 51:10", ["puro", "forte", "alegre", "novo"], "Salmos 51:10. Davi orou assim depois de reconhecer o erro."),
      mito("davi", "Davi construiu o templo de Jerusalém.", false, "1 Reis 6:1. Quem construiu foi Salomão. Davi juntou os materiais."),
      pares("davi", "Ligue cada um à relação com Davi:", [["Salomão", "Filho que foi rei"], ["Absalão", "Filho que se rebelou"], ["Golias", "Gigante filisteu"], ["Jônatas", "Melhor amigo"]], "1 e 2 Samuel."),
    ],
  ]),
  capitulo(205, "Elias", "Fogo, vento e silêncio", "🔥", ["1 Reis", "2 Reis"], [
    [
      escolha("elias", "O que Elias anunciou ao rei Acabe?", ["Que não choveria", "Que haveria guerra", "Que ele seria rei", "Que viria um dilúvio"], "1 Reis 17:1. Nem chuva nem orvalho, até nova palavra."),
      escolha("elias", "Que ave levava comida para Elias no ribeiro?", ["Corvos", "Pombas", "Águias", "Codornizes"], "1 Reis 17:6. Traziam pão e carne de manhã e à noite."),
      onde("elias", "Em que cidade Elias foi ajudado por uma viúva?", ["Sarepta", "Siló", "Jericó", "Damasco"], "1 Reis 17:9. Ficava fora de Israel, na região de Sidom."),
      fato("elias", "A farinha e o azeite da viúva acabaram no dia seguinte.", false, "1 Reis 17:16. Não faltaram enquanto durou a seca."),
      pares("elias", "Ligue cada um ao seu papel:", [["Acabe", "Rei de Israel"], ["Jezabel", "Rainha que perseguiu Elias"], ["Eliseu", "Sucessor de Elias"], ["Baal", "Ídolo adorado na época"]], "1 Reis 16 a 19."),
    ],
    [
      onde("elias", "Em qual monte Elias desafiou os profetas de Baal?", ["Monte Carmelo", "Monte Sinai", "Monte das Oliveiras", "Monte Ararate"], "1 Reis 18:19 e 20."),
      numero("elias", "Quantos profetas de Baal estavam lá?", ["50", "120", "300", "450"], 3, "1 Reis 18:22. Do outro lado, Elias estava sozinho."),
      escolha("elias", "O que Elias mandou jogar sobre o altar antes de orar?", ["Água", "Azeite", "Vinho", "Areia"], "1 Reis 18:33 a 35. Assim ninguém diria que era truque."),
      montar("elias", "Só o Senhor é Deus", "1 Reis 18:39", ["Baal", "fogo"], "1 Reis 18:39. O povo gritou isso quando o fogo caiu."),
      quem("elias", "Até quando coxeareis entre dois pensamentos?", ["Elias", "Acabe", "Eliseu", "Moisés"], "1 Reis 18:21. Era um pedido para o povo decidir a quem servir."),
    ],
    [
      fato("elias", "Depois da vitória no Carmelo, Elias teve medo e pediu para morrer.", true, "1 Reis 19:3 e 4. A Bíblia mostra o cansaço dos heróis também."),
      escolha("elias", "O que o anjo ofereceu a Elias debaixo do zimbro?", ["Pão e água", "Uma espada", "Um manto novo", "Um mapa"], "1 Reis 19:5 a 8. Antes de qualquer conversa, comida e descanso."),
      escolha("elias", "Como Deus falou com Elias no monte Horebe?", ["Numa voz mansa e delicada", "Num grande terremoto", "Num vento muito forte", "No meio do fogo"], "1 Reis 19:11 e 12. O Senhor não estava no vento, nem no terremoto, nem no fogo."),
      ordem("elias", "Coloque em ordem:", ["Subiu ao céu num redemoinho", "Foi alimentado por corvos", "Ouviu Deus no Horebe", "Desafiou os profetas de Baal"], [1, 3, 2, 0], "1 Reis 17 a 2 Reis 2."),
      mito("elias", "Elias subiu ao céu dentro do carro de fogo.", false, "2 Reis 2:11. O carro de fogo separou Elias de Eliseu, mas o texto diz que ele subiu num redemoinho."),
    ],
  ]),
  capitulo(206, "Ester", "Coragem na hora certa", "👑", ["Ester"], [
    [
      onde("ester", "Em que império Ester se tornou rainha?", ["Pérsia", "Egito", "Roma", "Grécia"], "Ester 1:1 a 3. O palácio ficava em Susã."),
      misterio("ester", ["Criei Ester como filha.", "Descobri um plano para matar o rei.", "Não me curvei diante de Hamã."], ["Mardoqueu", "Neemias", "Esdras", "Daniel"], "Ester 2:7, 2:22 e 3:2. Ele era primo de Ester."),
      escolha("ester", "Qual rainha perdeu o lugar por não obedecer ao rei?", ["Vasti", "Jezabel", "Bate-Seba", "Atalia"], "Ester 1:12 e 19."),
      fato("ester", "Ester contou logo que era judia.", false, "Ester 2:10. Mardoqueu pediu que ela não revelasse."),
      pares("ester", "Ligue cada um ao seu papel:", [["Assuero", "Rei da Pérsia"], ["Hamã", "Inimigo dos judeus"], ["Mardoqueu", "Primo de Ester"], ["Vasti", "Primeira rainha"]], "Livro de Ester, capítulos 1 a 3."),
    ],
    [
      escolha("ester", "Qual era o plano de Hamã?", ["Destruir os judeus", "Roubar o trono do rei", "Queimar Jerusalém", "Prender a rainha"], "Ester 3:6 e 13. O decreto valia para todas as províncias do reino."),
      lacuna("ester", "E quem sabe se para tal ___ como este chegaste a este reino?", "Ester 4:14", ["tempo", "rei", "lugar", "povo"], "Ester 4:14. Foi o recado de Mardoqueu para ela."),
      escolha("ester", "Por que era perigoso Ester procurar o rei?", ["Ela não tinha sido chamada", "O rei estava fora, em guerra", "O palácio estava fechado", "Hamã guardava a porta dia e noite"], "Ester 4:11. Quem entrava sem ser chamado podia morrer. Só escapava se o rei estendesse o cetro."),
      numero("ester", "Por quantos dias Ester pediu que o povo jejuasse?", ["3 dias", "7 dias", "10 dias", "40 dias"], 0, "Ester 4:16. Ela jejuou junto antes de agir."),
      quem("ester", "E, perecendo, pereço.", ["Ester", "Mardoqueu", "Rute", "Débora"], "Ester 4:16. Ela decidiu ir mesmo com medo."),
    ],
    [
      escolha("ester", "O que Ester pediu ao rei primeiro?", ["Que viesse a um banquete", "Que mandasse prender Hamã", "Que desse a ela metade do reino", "Que chamasse o exército"], "Ester 5:4. Hamã também foi convidado. Ela esperou o momento certo."),
      fato("ester", "Hamã foi obrigado a honrar Mardoqueu pelas ruas da cidade.", true, "Ester 6:10 e 11. Ele achava que a homenagem seria para ele."),
      ordem("ester", "Coloque a história em ordem:", ["Os judeus foram salvos", "Ester virou rainha", "Ester revelou o plano no banquete", "Hamã fez o decreto"], [1, 3, 2, 0], "Ester 2 a 9."),
      escolha("ester", "Que festa lembra esse livramento até hoje?", ["Purim", "Páscoa", "Pentecostes", "Tabernáculos"], "Ester 9:26. O nome vem de pur, a sorte lançada por Hamã."),
      mito("ester", "O livro de Ester não menciona o nome de Deus nenhuma vez.", true, "É verdade no texto hebraico. Mesmo sem o nome, muitos leitores veem o cuidado de Deus em cada detalhe."),
    ],
  ]),
  capitulo(207, "Daniel", "Fiel longe de casa", "🦁", ["Daniel"], [
    [
      onde("daniel", "Para onde Daniel foi levado ainda jovem?", ["Babilônia", "Egito", "Roma", "Nínive"], "Daniel 1:1 a 6. Foi levado no cativeiro de Judá."),
      escolha("daniel", "O que Daniel pediu para comer no lugar da comida do rei?", ["Legumes e água", "Pão e vinho", "Peixe e mel", "Carne de cordeiro"], "Daniel 1:12. Ele não quis se contaminar."),
      numero("daniel", "Por quantos dias durou o teste da comida?", ["7 dias", "10 dias", "21 dias", "40 dias"], 1, "Daniel 1:12 a 15. No fim, os quatro pareciam mais saudáveis."),
      fato("daniel", "Daniel recebeu outro nome na Babilônia: Beltessazar.", true, "Daniel 1:7. Os amigos dele também ganharam nomes novos."),
      escolha("daniel", "Que rei teve o sonho da grande estátua?", ["Nabucodonosor", "Dario, da Média", "Faraó, do Egito", "Ciro, da Pérsia"], "Daniel 2:1 e 31. Daniel contou o sonho e o significado."),
    ],
    [
      escolha("daniel", "Por que os três amigos foram jogados na fornalha?", ["Não se curvaram diante da estátua", "Tentaram fugir do palácio", "Roubaram o tesouro do rei", "Derrubaram a estátua do rei"], "Daniel 3:12 a 18. A estátua era de ouro, e todos tinham que adorá-la."),
      pares("daniel", "Ligue o nome hebreu ao nome babilônico:", [["Hananias", "Sadraque"], ["Misael", "Mesaque"], ["Azarias", "Abede-Nego"], ["Daniel", "Beltessazar"]], "Daniel 1:7."),
      numero("daniel", "Quantas pessoas o rei viu andando dentro do fogo?", ["2", "3", "4", "7"], 2, "Daniel 3:25. Entraram três, e o rei viu quatro."),
      fato("daniel", "Os três saíram da fornalha com cheiro de fumaça.", false, "Daniel 3:27. Nem cheiro de fogo ficou neles."),
      escolha("daniel", "O que apareceu escrevendo na parede durante a festa de Belsazar?", ["Dedos de mão de homem", "Um anjo com espada", "Uma pena de ouro", "Uma chama"], "Daniel 5:5. Daniel leu a mensagem para o rei."),
    ],
    [
      numero("daniel", "Quantas vezes por dia Daniel orava?", ["3 vezes", "5 vezes", "7 vezes", "10 vezes"], 0, "Daniel 6:10. Ele manteve o costume mesmo com a proibição."),
      escolha("daniel", "Por que Daniel foi jogado na cova dos leões?", ["Continuou orando a Deus", "Planejou matar o rei Dario", "Recusou um cargo no palácio", "Fugiu da cidade"], "Daniel 6:7 a 16. Os inimigos criaram uma lei só para pegá-lo."),
      montar("daniel", "O meu Deus enviou o seu anjo", "Daniel 6:22", ["leões", "rei"], "Daniel 6:22. E o anjo fechou a boca dos leões."),
      misterio("daniel", ["Assinei uma lei sem pensar.", "Passei a noite sem dormir e sem comer.", "Corri de manhã cedo até a cova."], ["Dario", "Nabucodonosor", "Belsazar", "Ciro"], "Daniel 6:18 a 20. O rei gostava de Daniel e tentou salvá-lo."),
      ordem("daniel", "Coloque em ordem:", ["Daniel na cova dos leões", "Teste dos legumes", "Escrita na parede", "Amigos na fornalha"], [1, 3, 2, 0], "Daniel 1, 3, 5 e 6."),
    ],
  ]),
  capitulo(208, "Jonas", "O profeta que fugiu", "🐋", ["Jonas"], [
    [
      onde("jonas", "Para que cidade Deus mandou Jonas?", ["Nínive", "Jerusalém", "Babilônia", "Damasco"], "Jonas 1:2. Era uma grande cidade da Assíria, inimiga de Israel."),
      onde("jonas", "Para onde Jonas tentou fugir?", ["Társis", "Egito", "Roma", "Éfeso"], "Jonas 1:3. Ficava na direção oposta."),
      escolha("jonas", "O que Jonas fazia durante a tempestade?", ["Dormia", "Remava", "Cantava", "Pescava"], "Jonas 1:5. Os marinheiros estavam apavorados, e ele dormia no porão do navio."),
      escolha("jonas", "Como descobriram que a tempestade era por causa de Jonas?", ["Lançaram sortes", "Um anjo contou", "Ele deixou uma carta", "O capitão sonhou"], "Jonas 1:7."),
      fato("jonas", "Jonas pediu para ser lançado ao mar.", true, "Jonas 1:12. Os marinheiros ainda tentaram remar antes de aceitar."),
    ],
    [
      numero("jonas", "Quanto tempo Jonas ficou dentro do peixe?", ["1 dia e 1 noite", "3 dias e 3 noites", "7 dias e 7 noites", "10 dias e 10 noites"], 1, "Jonas 1:17. Jesus citou isso em Mateus 12:40."),
      mito("jonas", "O livro de Jonas diz que ele foi engolido por uma baleia.", false, "Jonas 1:17. O texto fala em um grande peixe, sem dizer qual animal era."),
      montar("jonas", "Do Senhor vem a salvação", "Jonas 2:9", ["mar", "tempestade"], "Jonas 2:9. É o fim da oração dele dentro do peixe.", ["A salvação vem do Senhor"]),
      escolha("jonas", "O que aconteceu depois da oração?", ["O peixe o vomitou em terra", "Um barco o resgatou", "Ele nadou até a praia", "Um anjo o carregou"], "Jonas 2:10."),
      fato("jonas", "Deus chamou Jonas uma segunda vez para a mesma missão.", true, "Jonas 3:1 e 2. Ele teve outra chance."),
    ],
    [
      numero("jonas", "Jonas disse que Nínive seria destruída em quantos dias?", ["3 dias", "7 dias", "30 dias", "40 dias"], 3, "Jonas 3:4."),
      escolha("jonas", "O que os moradores de Nínive fizeram ao ouvir a mensagem?", ["Creram em Deus e jejuaram", "Expulsaram Jonas da cidade", "Atacaram Israel", "Riram da mensagem dele"], "Jonas 3:5 a 8. Até o rei se vestiu de pano de saco."),
      escolha("jonas", "Como Jonas reagiu quando a cidade foi poupada?", ["Ficou irado", "Fez uma festa", "Voltou para casa cantando", "Ficou morando lá"], "Jonas 4:1. Ele queria ver o castigo, não o perdão."),
      pares("jonas", "Ligue cada coisa ao que ela fez:", [["Peixe", "Engoliu Jonas"], ["Aboboreira", "Deu sombra"], ["Verme", "Secou a planta"], ["Vento", "Trouxe calor"]], "Jonas 1:17 e 4:6 a 8. Em cada caso, foi Deus quem enviou."),
      ordem("jonas", "Coloque em ordem:", ["Ficou irado com o perdão", "Fugiu para Társis", "Pregou em Nínive", "Orou dentro do peixe"], [1, 3, 2, 0], "Jonas 1 a 4."),
    ],
  ]),
];
