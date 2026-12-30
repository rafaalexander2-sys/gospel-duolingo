import type { Capitulo } from "@/types";
import { fato, mito, escolha, quem, numero, misterio, lacuna, montar, pares, ordem, capitulo } from "../atalhos";

export const vidaDeNoe: Capitulo[] = [
  capitulo(801, "A construção da arca", "Obedecer sem ver", "🔨", ["Gênesis", "Mateus", "Hebreus", "2 Pedro"], [
    [
      quem("noe", "Este nos consolará acerca de nossas obras e do trabalho de nossas mãos", ["Lameque", "Noé", "Adão", "Caim"], "Gênesis 5:28 e 29. Foi o pai de Noé quem disse isso quando ele nasceu. O trabalho na terra era pesado, e o menino trouxe esperança."),
      escolha("noe", "Noé andava com Deus. De quem Gênesis já tinha dito a mesma coisa?", ["Enoque", "Caim", "Lameque", "Canaã"], "Gênesis 5:24 e 6:9. Enoque era bisavô de Noé. O exemplo de fé já existia na família."),
      fato("noe", "Nos dias de Noé, a terra estava cheia de violência.", true, "Gênesis 6:11. O texto resume assim aquele tempo. Noé vivia no meio disso e continuou fiel."),
      pares("noe", "Ligue cada parte da arca ao que Deus mandou:", [["Madeira", "De gôfer"], ["Revestimento", "Betume"], ["Porta", "No lado"], ["Andares", "Três"]], "Gênesis 6:14 a 16. O betume tapava as frestas e não deixava a água entrar."),
      fato("noe", "Noé fez a arca exatamente como Deus tinha mandado.", true, "Gênesis 6:22. O texto não registra nenhuma reclamação nem mudança no plano. Ele ouviu e fez."),
    ],
    [
      mito("noe", "A Bíblia conta que Noé saiu caçando os animais um por um.", false, "Gênesis 6:20 e 7:9. O texto não fala de caçada. Deus disse que os animais viriam até Noé, e eles entraram dois a dois."),
      escolha("noe", "O que mais Deus mandou Noé juntar para levar na arca?", ["Comida para todos", "Armas para a defesa", "Ouro e pedras raras", "Redes para a pesca"], "Gênesis 6:21. Havia alimento para a família e para os animais. Deus cuidou também do dia a dia."),
      lacuna("noe", "Entra na arca, tu e toda a tua ___, porque tenho visto que és justo diante de mim nesta geração.", "Gênesis 7:1", ["casa", "cidade", "tropa", "colheita"], "Gênesis 7:1. Aqui, casa quer dizer família. A esposa, os filhos e as noras entraram com ele."),
      numero("noe", "Depois da ordem de entrar na arca, em quantos dias a chuva começaria?", ["3", "7", "40", "100"], 1, "Gênesis 7:4 e 10. Quarenta foi o tempo que choveu. Antes disso houve uma semana de espera."),
      escolha("noe", "Quem fechou a arca depois que todos entraram?", ["O Senhor", "Noé", "Um anjo", "Os filhos de Noé"], "Gênesis 7:16. É um detalhe bonito: Noé construiu a arca, mas foi Deus quem o fechou em segurança."),
    ],
    [
      ordem("noe", "Coloque o começo do dilúvio em ordem:", ["Os montes ficaram cobertos", "Deus mandou Noé entrar na arca", "As águas levantaram a arca", "A chuva começou a cair"], [1, 3, 2, 0], "Gênesis 7:1 a 20. A mesma água que cobriu tudo ergueu a arca e quem estava nela."),
      fato("noe", "Gênesis diz que a água do dilúvio veio só da chuva.", false, "Gênesis 7:11. As fontes do grande abismo também se romperam. A água veio de cima e de baixo."),
      escolha("noe", "Jesus falou dos dias de Noé. Como o povo vivia antes do dilúvio?", ["Seguia a rotina sem perceber", "Ajudava a construir a arca", "Fugia para os montes altos", "Guardava comida para a cheia"], "Mateus 24:38 e 39. Comiam, bebiam e se casavam. Jesus usou esse exemplo para chamar as pessoas a ficarem atentas."),
      escolha("noe", "Como a segunda carta de Pedro chama Noé?", ["Pregador da justiça", "Pai de muitos povos", "Construtor de navios", "Rei da terra antiga"], "2 Pedro 2:5. Gênesis não registra nenhuma pregação dele. Pedro acrescenta esse lado da história."),
      montar("noe", "preparou uma arca para o salvamento da sua família", "Hebreus 11:7", ["trono", "choveu"], "Hebreus 11:7. Ele foi avisado de coisas que ainda não se viam. Acreditou primeiro e construiu depois.", ["para o salvamento da sua família preparou uma arca"]),
    ],
  ], {
    nomes: ["Um homem diferente", "Todos a bordo", "As águas chegaram"],
    falas: [
      ["Oi, eu sou Noé! Muita gente só lembra dos meus bichos, mas a minha história começa bem antes deles.", "Deus me deu um projeto enorme. Preste atenção nos detalhes, porque eu precisei prestar."],
      ["A arca ficou pronta. Agora vinha a parte mais movimentada: colocar todo mundo lá dentro.", "Tinha asa, pata, casco e muita família para acomodar. Vem ver como foi."],
      ["Quando a água veio, eu entendi o tamanho do aviso que tinha recebido.", "Muito tempo depois, outras pessoas da Bíblia ainda falavam de mim. Vamos ver o que disseram."],
    ],
  }),
  capitulo(802, "Um novo começo", "A promessa de Deus", "🕊️", ["Gênesis", "Isaías", "Ezequiel", "Lucas"], [
    [
      escolha("noe", "O que Deus fez passar sobre a terra quando as águas começaram a baixar?", ["Um vento", "Um fogo", "Um terremoto", "Uma nuvem de pó"], "Gênesis 8:1. O texto diz que Deus se lembrou de Noé e dos animais. Ninguém na arca tinha sido esquecido."),
      lacuna("noe", "mas a pomba não achou onde pousar a planta do ___, e voltou a ele para a arca", "Gênesis 8:9", ["pé", "mar", "rio", "céu"], "Gênesis 8:9. A água ainda cobria a terra. Noé estendeu a mão e a recolheu com cuidado."),
      ordem("noe", "Coloque os voos em ordem:", ["A pomba trouxe uma folha", "O corvo foi solto", "A pomba não voltou mais", "A pomba voltou sem nada"], [1, 3, 0, 2], "Gênesis 8:6 a 12. Entre um voo e outro da pomba, Noé esperou uma semana. Foi preciso paciência."),
      fato("noe", "Assim que viu a terra enxuta, Noé saiu da arca sem esperar por Deus.", false, "Gênesis 8:13 a 18. Ele olhou, viu a terra enxuta e continuou lá dentro. Só saiu quando Deus mandou."),
      fato("noe", "Os animais também saíram da arca para encher a terra de novo.", true, "Gênesis 8:17 a 19. Deus queria que eles se multiplicassem. O recomeço era para toda a criação."),
    ],
    [
      escolha("noe", "Depois da oferta de Noé, o que Deus decidiu no coração?", ["Não ferir mais todo ser vivo", "Dar a Noé uma grande cidade", "Esconder a arca nos montes", "Escolher um rei para a terra"], "Gênesis 8:20 e 21. Deus sabia que o coração humano ainda era inclinado ao mal. Mesmo assim, escolheu a misericórdia."),
      pares("noe", "Na promessa de Deus, cada coisa vem com o seu oposto. Ligue os opostos:", [["Sementeira", "Ceifa"], ["Frio", "Calor"], ["Verão", "Inverno"], ["Dia", "Noite"]], "Gênesis 8:22. Enquanto a terra durar, esse ritmo continua. Cada amanhecer lembra que Deus cumpre o que diz."),
      fato("noe", "Depois do dilúvio, Deus disse a Noé que os animais também serviriam de alimento.", true, "Gênesis 9:3 e 4. Havia um limite: a carne não devia ser comida com o sangue, que representa a vida."),
      escolha("noe", "Que motivo Deus deu a Noé para proteger a vida das pessoas?", ["Elas são imagem de Deus", "Elas vivem muitos anos", "Elas cuidam dos animais", "Elas constroem cidades"], "Gênesis 9:6. A mesma ideia aparece na criação, em Gênesis 1:27. O dilúvio não apagou esse valor."),
      montar("noe", "não haverá mais dilúvio, para destruir a terra", "Gênesis 9:11", ["barco", "ontem"], "Gênesis 9:11. O texto não registra nenhum pedido de Noé. A iniciativa da promessa foi de Deus.", ["para destruir a terra não haverá mais dilúvio", "não haverá dilúvio mais para destruir a terra", "não mais haverá dilúvio para destruir a terra", "para destruir a terra não mais haverá dilúvio", "para destruir a terra não haverá dilúvio mais"]),
    ],
    [
      fato("noe", "A Bíblia mostra só as qualidades de Noé e não conta nenhum erro dele.", false, "Gênesis 9:20 e 21. Depois do dilúvio, ele bebeu vinho demais e passou vergonha. Até um homem justo precisa da graça de Deus."),
      numero("noe", "Quantos anos Noé viveu ao todo?", ["120", "500", "777", "950"], 3, "Gênesis 9:28 e 29. Ele ainda viveu 350 anos depois do dilúvio. A história dele não terminou na arca."),
      escolha("noe", "Isaías lembrou as águas de Noé para falar de quê?", ["De um juramento de Deus", "De uma viagem por mar", "De uma seca muito longa", "De um exército inimigo"], "Isaías 54:9. Deus jurou que aquelas águas não voltariam. Isaías usa isso para consolar um povo que sofria."),
      escolha("noe", "Ezequiel cita Noé junto de outros dois homens justos. Quem são eles?", ["Daniel e Jó", "Moisés e Arão", "Davi e Samuel", "Elias e Eliseu"], "Ezequiel 14:14. O profeta avisa que nem a justiça desses três salvaria outras pessoas daquela terra. Cada um responde a Deus."),
      misterio("noe", ["Entrei na arca com a minha esposa.", "Eu e um irmão cobrimos nosso pai com uma capa.", "Lucas me inclui entre os antepassados de Jesus."], ["Sem", "Cam", "Jafé", "Canaã"], "Gênesis 9:23 e Lucas 3:36. Sem e Jafé cobriram Noé com respeito. A família de Jesus vem pela linha de Sem."),
    ],
  ], {
    nomes: ["A longa espera", "Pés no chão", "O que ficou"],
    falas: [
      ["A chuva parou, mas sair da arca ainda ia demorar. Você já esperou muito por alguma coisa?", "As aves me ajudaram a saber como estava lá fora. Acompanhe os voos comigo."],
      ["Que alegria pisar em terra firme! A primeira coisa que eu quis foi agradecer.", "Deus falou comigo e com meus filhos sobre a vida dali para a frente. Era um mundo para recomeçar."],
      ["A minha vida não acabou no arco nas nuvens. Ainda vivi muita coisa depois que a terra secou.", "Profetas e evangelistas também lembraram da minha família. Quero ver se você descobre onde."],
    ],
  }),
];
