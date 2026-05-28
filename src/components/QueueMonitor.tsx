import React, { useState, useEffect } from 'react';
import { useQueue } from '../context/QueueContext';

// ============================================================
// MASSIVE LIBRARY OF 200+ HILARIOUS Waitroom Thoughts!
// Divided into contextual pools for ultimate variety & laughter.
// ============================================================

// 1. STANDARD WAITING THOUGHTS (241 Frases de Fila Geral)
const FUNNY_PHRASES_WAITING = [
  "Essa fila tá mais lenta que tartaruga manca com cãibra! 🐢",
  "Pelo menos a música do Waitroom é braba! 😎🎧",
  "Quem aí quer dividir uma pizza de R$ 90 enquanto espera? 🍕",
  "A minha bateria tá em 3%... socorro, cadê o carregador?! 🔌🔋",
  "Será que dá tempo de tomar um banho, jantar e voltar? 🚿🍜",
  "Já zerei o jogo de guitarra umas 10 vezes só pra passar o tempo! 🎸🔥",
  "Esperando na fila, mas já parcelando o look em 12x no cartão! 💸✨",
  "Só saio daqui com meu ingresso premium na mão! 🎫🚀",
  "Alguém me dá um abraço pra passar essa ansiedade? 🥺",
  "Se eu der F5 a fila anda ou eu entro em desespero? 😭😭",
  "Atenção: o último da fila paga a rodada de refri! 🥤🎉",
  "Se organizar direitinho, todo mundo entra no show! 🫂",
  "FilaVibe tá animada hoje, hein! 🥳💃",
  "Meu coração bate no ritmo dos lasers do Alok! ⚡️",
  "Ansiedade nível: checando o lugar na fila a cada 2 segundos! 👀",
  "Dizem que quem espera sempre alcança... ou vira estátua de museu! 🗿",
  "Só vim pelo show, mas vou ficar pela fofoca da fila! 🫶💬",
  "Cambistas, nem tentem! Aqui a segurança é criptografada! 👮‍♂️🛑",
  "Tô me sentindo no vestibular de tanta tensão acumulada! 📝🤯",
  "Acho que vi o roadie da banda passando ali no fundo! 🎤😮",
  "Ingresso pista premium vem com direito a cafuné? 🥲",
  "Amigo, guarda meu lugar? Vou só ali comprar uma coxinha de R$25! 🍗",
  "Nível de paciência: Monge tibetano em dia de folga. 🧘‍♂️✨",
  "Minha bateria social acabou, mas a energia da fila tá 100%! 🔋💃",
  "Quem mais tá atualizando o extrato por puro masoquismo? 💳💸",
  "Alguém me belisca pra ver se não tô sonhando com o ingresso esgotado? 😴⚠️",
  "Se a vida te der uma fila virtual, jogue FilaVibe Guitar! 🎸🤘",
  "Bebam água! Hidratação na fila virtual é de lei! 💧🥤",
  "Será que se eu cantar 'Yellow' bem alto a fila anda mais rápido? 💛🎤",
  "Se eu conseguir comprar, prometo que não reclamo da fatura! (mentira) 🤫🏦",
  "Se der tela azul agora eu tenho um treco! 💻💥",
  "A fila anda devagar para que a gente possa apreciar nossa própria beleza. 💅",
  "Cadê o tio do churros oficial da fila virtual? 🥖😋",
  "Vibe do dia: Ansioso com estilo e copo de água na mão! 🍹✨",
  "Pelo menos aqui no ar condicionado não tem sol quente de 40 graus! 🏠☀️",
  "Meu dedo já tá calejado de tanto clicar nesses bonequinhos! 👆😂",
  "Atenção: Proibido dormir na fila virtual! Acorda, companheiro! ⏰👀",
  "Minhas economias foram pro espaço, mas minha alma vai pro show! 🌌💸",
  "Será que o Allianz Parque tem espaço pra minha ansiedade? 🏟️📈",
  "Meu gato tá me olhando como se eu fosse um doido varrido. 🐱🤪",
  "Fila virtual é igual montanha-russa: dá frio na barriga, mas vale a pena! 🎢",
  "A paciência é uma virtude que eu definitivamente não tenho hoje! 😤⏳",
  "Pedi um sinal pro universo e a fila andou 2 posições! Obrigado! ✨🪐",
  "Tô mais focado nessa compra do que nos meus boletos vencidos. 📈🤓",
  "Quem aí vai de pista e quem vai de camarote? (Eu vou de dividido em 10x!) 🎫💳",
  "Alô produção! Libera mais um lote aí pra salvar a pátria! 🙏🎟",
  "Se eu ganhar o ingresso, a janta hoje é miojo com sabor de vitória! 🍜⭐",
  "Gente, cuidado com o ghost-click no jogo! Apenas as notas perdidas tiram vida! 🎸❌",
  "Acho que a pessoa da minha frente parou pra tirar uma soneca. 😴💤",
  "Essa fila virtual tá mais concorrida que vaga em concurso público! 🚗🏢",
  "Vou fazer uma playlist só com as músicas da fila! 🎶📁",
  "Se eu passar no cartão de outra pessoa, conta como presente? 💳🎁",
  "Alguém na fila tem carregador portátil tipo C pra emprestar? 🔌📱",
  "Se o show for metade do que tô sofrendo nessa fila, vai ser lendário! 🤩⭐",
  "Nível de tensão: cortando sinal de Wi-Fi com os dentes! 🌐🦷",
  "O Wi-Fi da minha casa tá oscilando e meu coração também! 📶💔",
  "Queria que a vida andasse rápido igual a fila quando eu tô distraído. 🕒🚀",
  "Alguém tem um baralho pra gente jogar um truco virtual? 🃏🃏",
  "Essa fila tá me ensinando mais sobre resiliência do que a terapia. 🧠🧘",
  "Minha bateria tá em 5%... se cair a conexão eu choro em posição fetal! 😭⚡",
  "Meu cartão de crédito tá tremendo na carteira de medo. 💳☠️",
  "Se eu conseguir comprar, vou colocar o ingresso num quadro na sala! 🖼️🎫",
  "Se a fila não andar nos próximos 5 minutos, vou começar a fazer promessa.🕯️✨",
  "Já decorei o nome e sobrenome de todos os bonecos da minha frente! 🙋‍♂️📝",
  "Eu juro que ouvi o barulho da guitarra do Guitar Hero tocando de fundo! 🎸🔊",
  "Será que tem comida grátis pra quem passar de 1 hora na fila? 🍔🍟",
  "Paciência é meu segundo nome. O primeiro é 'Quero-meu-ingresso-agora'! 😤",
  "Minha família já acha que fui sequestrado pelo computador. 🖥️🕵️‍♂️",
  "Apenas 300 posições me separam do paraíso pop rock! 🏟️🌈",
  "Tô quase criando um fã clube para os avatares da fila! 👥💖",
  "Será que se eu piscar os olhos a fila zera? (Não funcionou) 👁️👁️",
  "Se eu ficar sem ingresso, vou cantar na calçada do estádio! 🎤⛺",
  "Atenção: Não aceito cambistas nem negatividade nesse quadrado! 🙅‍♂️🚫",
  "Alguém me passa a receita de um calmante natural de maracujá? 🍹🍃",
  "Venda de ingressos: a única hora que 5.000 pessoas viram amigas na fila. 🫂🌟",
  "Se eu conseguir comprar, prometo comer salada a semana toda! 🥬🥗",
  "Estou segurando o xixi há meia hora... fila, colabore! 🚽😭",
  "Tô me sentindo o próprio rockstar de tanto tocar guitarra nesse mini-game! 🤘🎸",
  "Queria ser um robô pra não sentir essa ansiedade no peito! 🤖💔",
  "A internet aqui de casa tá funcionando na base da fé e do cuspe! 🌐🙏",
  "Se eu não for nesse show, meu 2026 vai ficar incompleto! 📅😔",
  "Comprei o look do show antes de garantir o ingresso. Otimismo é tudo! 👗🕶️",
  "Será que os artistas sabem que a gente passa por esse teste de sobrevivência? 🥵👑",
  "Atenção: Se clicar no meu boneco, você ganha pontos de paciência! Clica aí! 🧘‍♂️👆",
  "Conquista desbloqueada: Sobrevivente da Fila Virtual! 🏆🎉",
  "Já fiz amizade com o boneco número #7. Ele é gente fina! 🤝🤖",
  "Não dou F5 nem sob decreto presidencial! 🛡️💻",
  "Nessa fila, a única coisa que anda rápido é a minha ansiedade. 📈❤️",
  "Se eu conseguir, vou comemorar igual final de Copa do Mundo! ⚽🏆",
  "Estou aceitando doações para pagar a taxa de conveniência... que facada! 🔪💸",
  "A fila tá mais lenta que segunda-feira de ressaca. 🗓️😴",
  "Será que dá tempo de ir buscar um café na padaria da esquina? ☕🥐",
  "Acho que o boneco do meio deu uma piscadela pra mim! 😉🙋‍♂️",
  "Se a fila travar, vou ligar pro suporte chorando em três idiomas. 😭📞",
  "O ingresso custa um rim, mas o show vale os dois! 🩺💎",
  "Atenção: Este avatar está em modo de hibernação por tempo indeterminado. 💤",
  "Estou enviando vibrações positivas para o servidor de ingressos! ⚡🛸",
  "Quem mais tá roendo as unhas até o cotovelo? 💅🦷",
  "Se eu conseguir, prometo que arrumo meu quarto hoje mesmo! 🧹🛌",
  "FilaVibe, por favor, me dê esse ingresso e leve minhas dívidas embora! 💸🙏",
  "O mini-game de ritmo salvou minha sanidade mental hoje! 🎸🧘",
  "Se eu ficar sem ingresso, vou invadir o palco de penetra! 🥷🎤",
  "Essa fila tá me testando mais que prova final de matemática! 📐🎒",
  "A minha ansiedade tá tão alta que tá orbitando a Lua! 🌙📈",
  "Alô produção! Libera mais um lote aí pra salvar a pátria! 🙏🎟",
  "A melhor diversão da internet é clicar nos bonecos da fila virtual! 😂💥",
  "Se organizar direitinho, a gente faz um churrasco virtual na fila! 🍢🍺",
  "Eu não nasci pra esperar, mas por esse show eu espero uma eternidade! 💖⏳",
  "Minha conexão tá tão lenta que parece que os dados vêm de pombo correio. 🐦📦",
  "Um minuto na fila virtual equivale a sete anos no mundo real! ⏰🌍",
  "Se a fila virtual fosse um esporte olímpico, eu já seria medalhista de ouro! 🥇🏃‍♂️",
  "Será que o vocalista sabe que eu existo e estou sofrendo aqui por ele? 🥺🎤",
  "Estou na fila e meu gato está dormindo em cima do meu teclado... ajuda! 🐱⌨️",
  "Se eu comprar o ingresso, vou ter que viver de luz e vento até o dia do show! 🌬️💸",
  "Um Pix de R$ 1000 cairia tão bem agora pra pagar essa taxa de conveniência... 💸🥲",
  "Será que esse avatar na minha frente está com o Wi-Fi da Nasa? Anda muito rápido! 🚀🌐",
  "Vou abrir um canal de ASMR com o som do meu teclado enquanto digito no chat. 🎙️⌨️",
  "Atenção: Procuro namorado(a) que também queira ir na pista premium comigo! 🥺❤️",
  "Já planejei todo o meu outfit pro show, só falta... o ingresso! 👗👞",
  "Minha internet de 10 megas está lutando como uma guerreira hoje! 💪📶",
  "Eu devia estar estudando para a prova, mas a prioridade é a sobrevivência na fila! 📝🔥",
  "Se eu ganhar esse ingresso, prometo não reclamar da louça por um mês inteiro! 🧼🍽️",
  "Será que a banda vai tocar aquela música super antiga e lado B que eu amo? 🎶🤩",
  "Amigo, se você ler isso, me manda boas energias! ✨🙌",
  "Fila virtual: a prova definitiva de que eu preciso treinar minha paciência. 🧘‍♂️🧘",
  "Acho que o servidor do site está rodando em uma batata assada. 🥔⚡",
  "Se a bateria acabar agora, eu viro um monstro de raiva! 🧟‍♂️🔋",
  "Já cantei o hino nacional três vezes pra ver se o tempo passa mais rápido. 🇧🇷🎶",
  "Alguém aí sabe se aceitam vale-refeição na compra do ingresso? 🍔💳",
  "Se eu passar de ano na fila, já ganho diploma de paciência avançada? 🎓⏳",
  "Vou ter que vender meu videogame pra pagar a taxa de serviço... vale a pena! 🎮💸",
  "Se eu entrar no show, vou gritar tão alto que vou perder a voz na primeira música! 🗣️⚡",
  "Acho que vou fazer uma tatuagem com o número da minha posição na fila! ✍️🔢",
  "Minha mãe perguntou por que estou encarando a tela há duas horas sem piscar. 👀👩‍👦",
  "Queria que o tempo no trabalho passasse rápido como a bateria do meu celular. 🕒🔋",
  "O show vai ser incrível! Já consigo sentir o grave do baixo batendo no peito! 🎸💓",
  "Estou aceitando patrocínio de qualquer marca de energético pra aguentar a fila! 🥤🔋",
  "Se der ruim, vou chorar ouvindo a playlist de sofrência no Spotify. 😭🎵",
  "A vida é muito curta para passar em filas... mas para essa banda eu espero duas vidas! ⏳❤️",
  "O avatar #3 ali na frente está com cara de quem vai comprar 4 ingressos! Que inveja! 🧑‍🤝‍🧑🎟️",
  "Acho que meu roteador está me dando um gelo... pisca, luz do Wi-Fi, pisca! 📶😭",
  "FilaVibe tá tão cheia que parece a linha vermelha do metrô às 18h! 🚇🚶‍♂️",
  "Estou fazendo uma dança da chuva, mas para a fila andar mais rápido! 🕺🌧️",
  "E se a gente fizesse um coral virtual aqui na fila agora? 🎤🎶",
  "Se o ingresso esgotar, vou mandar um e-mail comovente para o empresário da banda. 📧🥺",
  "Será que a pista premium tem open bar de água mineral? Pelo preço, devia ter! 💧💸",
  "Meu mouse está com o clique tão afiado que parece uma katana! 🗡️🖱️",
  "Atenção: Não pisque! Um milésimo de segundo pode custar seu lugar no paraíso! 👀✨",
  "Acho que a minha alma já comprou o ingresso, só falta o meu corpo conseguir! 👻🎟️",
  "Será que se eu colocar o celular no congelador ele para de esquentar com a fila? 📱❄️",
  "Já criei 50 teorias da conspiração sobre como o algoritmo da fila funciona. 🕵️‍♂️🌀",
  "Atenção, cambistas: eu tenho um cão de guarda virtual altamente treinado! 🐕🛑",
  "Se eu for pro show, prometo que gravo apenas 3 stories e curto o resto ao vivo! 📸🎸",
  "Vou doar sangue se conseguir esse ingresso, promessa é dívida! 🩸🙏",
  "Alguém me traz um café duplo com bastante açúcar, por favor! ☕⚡",
  "Estou atualizando a página do banco pra ver se o limite do cartão aumentou sozinho. 💳📈",
  "Esse jogo de guitarra do FilaVibe é melhor do que muito jogo de videogame caro! 🎸🔥",
  "A velocidade da fila hoje está igual à do trânsito na Marginal Pinheiros! 🚗🚗",
  "Será que o baterista da banda também sofre pra comprar ingresso de outros shows? 🥁🤔",
  "Eu só queria um abraço bem forte e um ingresso pista premium grátis. 🤗🎫",
  "Se eu conseguir comprar, vou fazer um post de superação de 3 páginas no LinkedIn! 💼📈",
  "Estou rezando para todos os deuses da internet e dos servidores de nuvem! ☁️🙏",
  "Se a fila não andar logo, meu cachorro vai começar a latir de ansiedade por mim! 🐕😤",
  "Já bebi 3 litros de água. Se eu for ao banheiro e a fila andar, eu choro! 🚽😭",
  "Alguém na fila quer trocar um rim por um ingresso pista premium? (Brincadeira, ou não...) 🩺💸",
  "Será que os caras da banda estão nos olhando por uma câmera secreta agora? 📸👀",
  "Essa fila tá mais disputada que o último pedaço de pudim no almoço de domingo! 🍮🔥",
  "Se eu conseguir, vou colocar o comprovante de compra como foto de perfil! 📸🎟️",
  "Estou sentindo que hoje é o meu dia de sorte! Vai dar tudo certo! ✨🍀",
  "Acho que o boneco do meu lado está tentando ler a senha do meu cartão! 🤫👀",
  "Fila virtual: o único lugar onde um milésimo de segundo dura uma eternidade! ⏳🌀",
  "Se der erro 502 agora, eu viro o Hulk de tanta raiva! 🟢🤬",
  "Quem mais tá com o coração batendo a 180 BPM sem ter feito nenhum exercício? 💓📈",
  "Já decorei o layout inteiro dessa página. Lindo design, por sinal! 🎨💻",
  "Queria que o meu salário subisse tão rápido quanto a minha ansiedade na fila. 💸📈",
  "Vou guardar esse ingresso em um cofre à prova de fogo e de roubo! 🗄️🎫",
  "Se eu não conseguir ir, vou ficar ouvindo o show da janela do meu apartamento! 🏢🎤",
  "Atenção: Não clique no botão Voltar! Repito: NÃO CLIQUE! 🚫💻",
  "Se eu conseguir comprar, a comemoração vai durar até o dia do show! 🎉🥳",
  "Estou tendo um caso sério de amor e ódio com essa barra de progresso. 📈💔",
  "Minha paciência está pendurada por um fio de Wi-Fi de 2.4GHz... 🌐🧶",
  "Será que o show vai ter chuva de papel picado e fogos de artifício? 🎆🎊",
  "Se eu for nesse show, vou cantar tão alto que o vocalista vai me passar o microfone! 🎤😎",
  "Estou aceitando pix de R$ 1 para me ajudar a pagar a taxa de conveniência! 🪙🙏",
  "Minhas mãos estão tão geladas que parecem dois picolés de limão! 🍋🥶",
  "Se a fila virtual andasse no ritmo do meu combo no Guitar Hero, já teria comprado! 🎸⚡",
  "Será que eles vendem camiseta oficial do show por menos de um olho da cara? 👕💸",
  "Já planejei a legenda perfeita para a foto do show! Só falta a foto. E o show. E o ingresso. 📸✨",
  "Meu gato acabou de passar pelo teclado e a fila não atualizou. Ufa! 🐱🚶‍♂️",
  "Se eu ficar sem ingresso, vou passar o fim de semana comendo chocolate e chorando. 🍫😭",
  "Estou mandando boas vibrações para as torres de internet da cidade toda! 🗼⚡",
  "Atenção: Se você ver alguém correndo de alegria na rua hoje, provavelmente sou eu! 🏃‍♂️🎉",
  "Se eu conseguir comprar, prometo arrumar meu guarda-roupa que tá um caos! 🧹👕",
  "Quem aí quer fazer um grupo no WhatsApp pra fofocar enquanto espera? 📱💬",
  "Estou sentindo uma conexão espiritual muito forte com o boneco número #5! 🧠✨",
  "A fila está tão devagar que acho que o servidor tá funcionando a lenha! 🪵🚂",
  "Se eu conseguir, vou dar um grito que o vizinho vai achar que ganhei na Mega-Sena! 📣💰",
  "Minhas pernas estão tremendo só de pensar em estar na Pista Premium! 💃🔥",
  "Acho que vou tomar um chá de camomila para não infartar nos próximos minutos! 🍵🧘",
  "Se a vida te der limões, faça limonada. Se der fila virtual, jogue FilaVibe! 🎸🍋",
  "Já zerei todos os meus créditos de paciência para o resto do ano! ⏳❌",
  "Será que se eu cantar bem afinado o algoritmo me coloca em primeiro? 🎤🎶",
  "O meu cartão de crédito já está cadastrado em 3 navegadores diferentes por segurança! 💳🛡️",
  "Atenção: O amor pela banda supera qualquer fila de 10 mil pessoas! ❤️🏟️",
  "Se eu conseguir comprar, prometo ligar para a minha avó hoje mesmo! 👵☎️",
  "Estou quase ligando para o meu provedor de internet para pedir prioridade na rede! 📞🌐",
  "Quem mais tá com a aba do banco aberta monitorando o saldo a cada segundo? 🏦💳",
  "Se eu conseguir o ingresso, vou passar o dia inteiro sorrindo igual um bobo! 😁✨",
  "Essa fila tá parecendo vestibular: muita tensão e pouca vaga! 📝🎓",
  "Alguém me diz que o show não vai esgotar nos próximos 10 minutos, por favor! 🙏🎟️",
  "Se o roteador queimar agora, eu compro outro em 5 minutos só pra não perder a vez! 🏃‍♂️🔌",
  "Estou mandando um sinal de fumaça digital para a equipe de TI do site! 💨💻",
  "Atenção: O boneco verde (Você) está prestes a fazer história! 🟢🏆",
  "Se eu for ao show, vou levar um cartaz gigante escrito 'FILAVIBE ME SALVOU'! 🪧🎉",
  "Minha bateria social na fila virtual está em 100%! Vamos interagir! 🗣️✨",
  "Acho que a pessoa na minha frente foi buscar o cartão na gaveta e se perdeu lá dentro. 🗄️🧐",
  "Se eu conseguir comprar, vou fazer uma dança da vitória épica no meio da sala! 🕺🔥",
  "Estou aceitando abraços virtuais de apoio moral de todos da fila! 🫂💖",
  "Atenção: Proibido desistir! A persistência é o segredo do sucesso! 💪🚪",
  "Se eu conseguir ir ao show, prometo que não reclamo do trânsito na volta! 🚗🤫",
  "A minha conexão com a internet está segurando minha vida por um fio bem fino! 🌐🧶",
  "Estou me sentindo um verdadeiro guerreiro cibernético lutando por um ingresso! ⚔️🤖",
  "Se o ingresso esgotar, vou passar o resto da semana ouvindo música triste no quarto. 😭🎶",
  "Já decorei todas as falas dos avatares da fila! Diversão garantida! 😂🗣️",
  "Se eu conseguir comprar, vou pagar um açaí gigante para o meu melhor amigo! 🍧🫂",
  "Atenção: O servidor do FilaVibe está aguentando firme! Devs de parabéns! 💻🔥",
  "Estou torcendo para que a fila dê um salto quântico e me jogue direto na compra! 🌀🚀",
  "Se eu conseguir o ingresso, vou emoldurar o comprovante e colocar na parede! 🖼️🎟",
  "Quem aí também tá com frio na barriga toda vez que a fila anda um pouquinho? 🥶📈",
  "A fila está lenta, mas a vibe tá incrível! Vamos que vamos! 🥳✨"
];

// 2. ALMOST THERE THOUGHTS (80 Frases de Quase Chegando - Pos <= 15)
const FUNNY_PHRASES_ALMOST = [
  "TÁ CHEGANDO! Quase a nossa vez! O coração tá disparado! 🤩⚡️",
  "Prepara o cartão de crédito e a senha de segurança! 💳🔥",
  "Nossa, a ansiedade tá batendo forte agora! Socorro! 📈🥺",
  "Olha lá, estamos na boca do gol! Não acredito! 🏟️✨",
  "Vai ser épico demais, meu Deus! Já sinto o som dos lasers! 🎤🥳",
  "Já tô com o mouse posicionado em cima do botão! 🖱️🚀",
  "Quem aí tá com o coração querendo sair pela boca? ❤️😮",
  "Falta super pouco! Prepara as cordas vocais pra gritar! 🗣️🎶",
  "Estamos quase na bilheteria virtual! Respira fundo! 🎫🏢",
  "A emoção tá a mil por hora! Frio na barriga total! 🤩 Rollercoaster!",
  "MENOS DE 15 PESSOAS NA FRENTE! É agora ou nunca! ⏳😱",
  "Se o site travar agora, eu dou um grito que a vizinhança inteira acorda! 💥🗣️",
  "Segura a mão de quem tá do lado! O momento tá chegando! 🤝⚡️",
  "Meu cartão tá na minha mão e o suor tá escorrendo na testa! 🥵💳",
  "Já consigo sentir o cheiro da pipoca do estádio! 🍿🏟️",
  "Contagem regressiva no cérebro ativada! 🧠🚀",
  "Fila, acelera que eu não aguento mais de ansiedade! 🏃‍♂️💨",
  "O show vai ser histórico e a nossa vitória na fila também! 🏆🌈",
  "Preparando o grito de guerra pra quando abrir a tela! 🔊🦁",
  "A contagem tá caindo! Quase lá, quase lá! 📈⭐",
  "Estou vendo a luz no fim do túnel da fila! 💡🚶‍♂️",
  "Meu dedo indicador tá pronto para o clique mais rápido da história! 👆⚡️",
  "Cartão liberado no aplicativo, limite checado, vai que vai! 🏦💸",
  "A adrenalina tá maior que pular de paraquedas! 🪂💥",
  "Se eu conseguir comprar, vou dar um pulo que vou quebrar o teto! 🦘🏢",
  "O coração tá batendo em ritmo de heavy metal! 🥁❤️",
  "Está tão perto que consigo ouvir os acordes de abertura! 🎸🔉",
  "Não ousa travar agora, computador! Eu confio em você! 💻🙏",
  "Estamos no topo da montanha-russa da fila virtual! 🎢😱",
  "Segura o choro que o ingresso tá quase na mão! 😭💖",
  "É agora que a mágica acontece! Foca na tela! ✨💻",
  "Menos de 10 na minha frente! Meu Deus do céu! 🛐⭐",
  "Prepara o print da tela de confirmação para postar no Insta! 📸📱",
  "A vitória está logo ali na próxima curva da fila! 🏁🏆",
  "Se der tudo certo, hoje a janta é banquete com champanhe! 🍾🥩",
  "Estou tendo palpitações de pura empolgação! 💓✨",
  "A barreira do som tá quase sendo quebrada pela velocidade da fila! 🔊⚡",
  "Quase lá! Sem pânico, sem pânico! (Entrando em pânico) 😱🤦‍♂️",
  "A bilheteria virtual tá abrindo as portas pra nós! 🎫🚪",
  "Prepara o confete que o ingresso tá vindo! 🎉🎟",
  "Meu Deus do céu! Posição menor que 15! O coração tá na boca! 💓😱",
  "Prepara o cartão de crédito e desativa o bloqueador de pop-ups rápido! 💳🔌",
  "Nossa, tá tão perto que eu já consigo ver o palco principal! 🏟️✨",
  "Eu não tô acreditando que a fila realmente andou até aqui! 😭🔥",
  "Coração batendo a mil por hora! A emoção é real! 📈⚡",
  "Está quase na hora do clique mais importante do meu ano! 🖱️🏆",
  "Não pisca agora! Se der tela azul eu desmaio no teclado! 👁️💻",
  "A adrenalina tá tão alta que eu acho que posso voar! 🪂💥",
  "Quase na bilheteria virtual! Rápido, confere o limite do banco! 🏦💸",
  "Prepara as cordas vocais, porque o grito de vitória tá chegando! 🗣️🎉",
  "Menos de 15 pessoas na minha frente! A vitória tá logo ali! 🏁✨",
  "Se o site travar agora, eu ligo na polícia da internet! 📞👮‍♂️",
  "Segura na mão de Deus e vai! O ingresso tá quase nosso! 🙏🎟",
  "O suor tá escorrendo na testa e a mão tá tremendo no mouse! 🥵🖱️",
  "Consigo até sentir o cheiro do hot-dog de R$ 30 do estádio! 🌭🏟️",
  "Contagem regressiva no cérebro a todo vapor! 🧠🚀",
  "Acelera, fila! Só mais um pouquinho e eu sou livre! 🏃‍♂️💨",
  "O show vai ser histórico e nós vamos fazer parte dele! 🏆🌟",
  "Prepara o grito de guerra! A bilheteria virtual tá à vista! 🔊🦁",
  "A contagem tá caindo rápido agora! Meu Deus do céu! 📈⭐",
  "Estou vendo a luz no fim do túnel da fila virtual! 💡🚶‍♂️",
  "Meu dedo indicador tá pronto para dar o clique mais rápido do mundo! 👆⚡",
  "Cartão na mão, código de segurança decorado! Vamos! 🏦💳",
  "A adrenalina está maior do que pular de bungee jump! 🪂💥",
  "Se der certo, hoje eu comemoro comendo pizza no jantar! 🍕🎉",
  "Coração batendo em ritmo de solo de bateria! 🥁❤️",
  "Consigo até ouvir a guitarra de abertura do show! 🎸🔉",
  "Não ousa travar agora, computador! Eu confio em você! 💻🙏",
  "Estamos no topo da montanha-russa! Que frio na barriga! 🎢😱",
  "Segura as lágrimas que o ingresso tá quase na tela! 😭💖",
  "A mágica tá prestes a acontecer! Foca total na tela! ✨💻",
  "Menos de 10 na minha frente! Minhas mãos estão suando! 🥵⭐",
  "Prepara o print para postar nos stories com a legenda 'venci'! 📸📱",
  "A linha de chegada está na próxima curva da fila virtual! 🏁🏆",
  "Se eu comprar, amanhã eu acordo cedo com um sorriso enorme! ☀️😁",
  "Estou tendo palpitações de pura ansiedade e alegria! 💓✨",
  "A velocidade da fila tá quebrando a barreira do som agora! 🔊⚡",
  "Quase lá! Respira... expira... não pira! 🧘‍♂️😱",
  "As portas do show estão se abrindo para mim agora! 🎫🚪",
  "Prepara a festa que o ingresso tá quase na minha carteira! 🎉🎟"
];

// 3. CELEBRATING THOUGHTS (60 Frases de Vez do Usuário - Pos == 1)
const FUNNY_PHRASES_CELEBRATING = [
  "CONSEGUIU! VAI LÁ COMPRAR! SUA VEZ! 🎉🎉",
  "Sua vez! Não vacila agora, vai rápido! 🎫🚀",
  "Uhuuu! É a nossa vez de brilhar na Pista Premium! 🥳💃",
  "Vai, clica em comprar antes que o lote mude! 🤩✨",
  "Não esquece de comprar o meu ingresso também, hein! 😂🫂",
  "Sua vez chegou! Corre pra fechar o carrinho! 🏃‍♂️💨",
  "Histórico! O ingresso dourado é seu! 🏆🌟",
  "Vai levar a Pista Premium né? Você merece! 👑🎫",
  "Estou chorando de emoção! Vai lá e brilha! 🥺🎉",
  "Nossa vez chegou, clica nesse botão verde agora! 🎫🔥",
  "VITÓRIA! O paraíso dos shows nos aguarda! 🏟️🌈",
  "Não acredito que esse momento chegou! Clica! 💻👀",
  "Bateu a tela de compra! Rápido, preenche tudo! ✍️⚡️",
  "O ingresso é nosso! O estádio vai tremer! 🏟️🎸",
  "É a glória eterna da fila virtual! Uhuuu! 🏆✨",
  "Clica com fé que o ingresso tá garantido! 🙏🎟",
  "Que momento lindo! Quero chorar de alegria! 😭💖",
  "A fila andou até o fim! Parabéns por sobreviver! 🥳🎖️",
  "Compra, compra, compra! Rápido como um flash! ⚡🏃‍♂️",
  "O cartão passou! O show é real! O sonho vai acontecer! 🤩🏦",
  "Estou pulando de alegria por você! Vai lá! 🦘🎉",
  "A contagem zerou! É a sua hora de vencer! 👑🔥",
  "Não olha pra trás, foca no botão de checkout! 🚪🛒",
  "O show vai ser incrível e a sua compra também! 🎸🌟",
  "Vencedor da Fila Virtual! Receba seu troféu! 🏆✨",
  "Você conseguiu! Vai representar a fila inteira no show! 🫂🎉",
  "Vai levar dois ingressos? Me convida! 😂🎫",
  "A emoção é inexplicável! Clica no botão de comprar! 🥳💥",
  "Parabéns! Você derrotou a fila virtual! ⚔️👾",
  "O ingresso tá quase na sua carteira digital! 📲🎫",
  "EU CONSEGUI! VAI LÁ COMPRAR! A HORA É AGORA! 🎉🎉",
  "Sua vez chegou! Rápido, preenche os dados do cartão! 🎫🚀",
  "Uhuuu! Pista Premium nos aguarda! O show é nosso! 🥳💃",
  "Clica em comprar antes que o cronômetro expire! 🤩✨",
  "Não esquece de garantir a meia-entrada se tiver direito! 🎫😎",
  "A contagem zerou! Corre pro carrinho de compras! 🏃‍♂️💨",
  "Vitória total! O ingresso dourado está na tela! 🏆🌟",
  "Vai de pista premium que você merece esse luxo hoje! 👑🎫",
  "A emoção é indescritível! Vai lá e faz bonito! 🥺🎉",
  "Clica nesse botão verde maravilhoso sem medo! 🎫🔥",
  "CONSEGUIMOS! O estádio vai tremer com a nossa presença! 🏟️🌈",
  "Não acredito que esse momento finalmente chegou! RÁPIDO! 💻👀",
  "A tela de checkout abriu! Digita rápido como um raio! ✍️⚡️",
  "O ingresso tá garantido! A guitarra vai chorar no show! 🏟️🎸",
  "É a glória eterna na fila virtual! Uhuuu! 🏆✨",
  "Confia no processo e clica com tudo no botão! 🙏🎟",
  "Que momento emocionante! Quero chorar de alegria! 😭💖",
  "Sobrevivemos à fila virtual! Você é um verdadeiro herói! 🥳🎖️",
  "Compra rápido antes que o lote vire! Vai, vai, vai! ⚡🏃‍♂️",
  "Cartão aprovado! O show é 100% real agora! 🤩🏦",
  "Estou pulando de alegria! O ingresso é seu! 🦘🎉",
  "A contagem zerou! Mostra quem manda nessa bilheteria! 👑🔥",
  "Foca no formulário, não erra o CPF pelo amor de Deus! 🚪🛒",
  "O show vai ser simplesmente inesquecível! Parabéns! 🎸🌟",
  "Você venceu o chefe final da fila virtual! 🏆✨",
  "O ingresso digital tá quase piscando na sua tela! 📲🎫",
  "Vai levar quantos ingressos? Não esquece dos amigos! 😂🎫",
  "A empolgação tá no limite máximo! Clica no checkout! 🥳💥",
  "Parabéns! Você derrotou os servidores congestionados! ⚔️👾",
  "O ingresso tá vindo! Prepara o coração pro show! 🎟️💖"
];

// 4. STALLING/IMPATIENT THOUGHTS (40 Frases de Reclamação - Pos == 1 & Demora)
const FUNNY_PHRASES_STALLING = [
  "VAI DORMIR NO PONTO? COMPRA LOGO! 😤",
  "Tem gente esperando aqui atrás, ô lerdo! 😾🎒",
  "Clica logo nesse botão ou eu vou passar na frente! 🏃‍♂️⚡️",
  "Está escolhendo a poltrona pelo satélite do Google? COMPRA! 🛰️😠",
  "A fila andou a vida toda pra você travar na bilheteria?! 🤦‍♂️💨",
  "SOU EU QUE VOU PASSAR NA SUA FRENTE! Sai da frente! 🤬",
  "Se você não quer esse ingresso, passa pra mim! 🎫💸",
  "Minha paciência já esgotou faz tempo! COMPRA LOGO! 😠💣",
  "Alguém tira esse lerdo do computador pelo amor de Deus! 🖥️😭",
  "Eu tenho show pra assistir e boleto pra pagar, anda! 😤🛒",
  "O lerdo da frente travou a compra pra fazer stories! 😠📸",
  "Clica no botão de comprar ou eu vou chorar aqui atrás! 😭🛑",
  "O cartão dele deve ter recusado, deixa eu passar! 💳😈",
  "A pessoa tá preenchendo o formulário com uma pena e tinta? ANDA! 🪶😠",
  "A ansiedade da fila inteira tá nas suas mãos, clica! 🌍💥",
  "Tem 5.000 pessoas querendo te empurrar da bilheteria! 🧑‍🤝‍🧑🧱",
  "Ele tá lendo os termos de uso de 40 páginas? COMPRA! 📖🤬",
  "Se você demorar mais 5 segundos eu vou invadir seu PC! 🥷💻",
  "Anda logo, a bateria do meu celular tá em 1%! 🔋☠️",
  "Lerdo demais! Clica nesse botão verde logo! 🤬🚪",
  "VAI DORMIR NO TECLADO? COMPRA LOGO ESSA DROGA! 😤",
  "Tem gente com a bateria em 1% aqui atrás, anda rápido! 😾⚡",
  "Clica logo ou eu vou invadir o seu navegador pra clicar! 🏃‍♂️⚡️",
  "Está lendo a política de privacidade inteira em latim? COMPRA! 📖😠",
  "A fila andou por duas horas pra você travar no checkout?! 🤦‍♂️💨",
  "SE VOCÊ NÃO CLICAR AGORA, EU VOU TE EMPURRAR DA FILA! 🤬",
  "Se desistiu, passa o cartão pra mim que eu compro! 🎫💸",
  "A minha paciência já evaporou! RÁPIDO COM ISSO! 😠💣",
  "Alguém arranca esse lerdo da frente da tela, socorro! 🖥️😭",
  "Tenho show pra ver e boleto pra vencer, anda logo! 😤🛒",
  "O cara travou a bilheteria pra tirar foto do cartão pro Insta! 😠📸",
  "Clica nesse botão verde de uma vez ou eu choro! 😭🛑",
  "O limite dele deve ter estourado, deixa eu passar na frente! 💳😈",
  "Ele tá escrevendo os dados do cartão com caneta tinteiro? ANDA! 🪶😠",
  "A ansiedade de milhares de pessoas tá na sua mão, clica! 🌍💥",
  "Tem uma multidão querendo te tirar daí à força! 🧑‍🤝‍🧑🧱",
  "Ele tá traduzindo os termos de compra com dicionário? COMPRA! 📖🤬",
  "Se você demorar mais 10 segundos, eu vou sabotar seu Wi-Fi! 🥷💻",
  "Anda logo, minha internet tá caindo e eu vou perder a vez! 🔋☠️",
  "Muito lerdo! Clica no botão de concluir a compra agora! 🤬🚪"
];

const EMOJI_POOL = ["🎵", "🎸", "⚡️", "🔥", "🎉", "✨", "😂", "🎫", "🚀", "🕺", "💃", "🥳", "🎟", "💖", "💤", "👑"];

interface AvatarReaction {
  jump: boolean;
  spin: boolean;
  shake: boolean;
  sleep: boolean;
  heart: boolean;
  rock: boolean;
  phrase: string;
  emojis: { char: string; angle: number; delay: number }[];
  customColor: string;
  customColorHead: string;
}

const QueueMonitor: React.FC = () => {
  const {
    selectedShow,
    queuePosition,
    queueTotal,
    waitTimeMin,
    proceedToCheckout,
    leaveQueue
  } = useQueue();

  // State to track reaction properties for each avatar ID
  const [reactions, setReactions] = useState<Record<number, AvatarReaction>>({});
  
  // Patience Points Gamification
  const [patiencePoints, setPatiencePoints] = useState<number>(0);
  const [achievement, setAchievement] = useState<string>("Iniciante da Fila 🟢");

  // Track elapsed time in seconds once queuePosition becomes 1
  const [secAtFirstPlace, setSecAtFirstPlace] = useState<number>(0);

  if (!selectedShow) return null;

  // Calculate queue progress percentage
  const progressPercent = Math.min(100, Math.max(0, ((312 - queuePosition) / 311) * 100));

  // Avatars array
  const avatars = [
    { id: 1, posOffset: -12, animClass: 'avatar-animated-1' },
    { id: 2, posOffset: -7, animClass: 'avatar-animated-2' },
    { id: 3, posOffset: -3, animClass: 'avatar-animated-3' },
    { id: 4, posOffset: 0, isUser: true, animClass: 'avatar-animated-4' }, // THE USER
    { id: 5, posOffset: 4, animClass: 'avatar-animated-1' },
    { id: 6, posOffset: 8, animClass: 'avatar-animated-2' },
    { id: 7, posOffset: 15, animClass: 'avatar-animated-3' },
    { id: 8, posOffset: 23, animClass: 'avatar-animated-4' },
    { id: 9, posOffset: 31, animClass: 'avatar-animated-1' }
  ];

  // Track time at first place
  useEffect(() => {
    let interval: any = null;
    if (queuePosition === 1) {
      interval = setInterval(() => {
        setSecAtFirstPlace(prev => prev + 1);
      }, 1000);
    } else {
      setSecAtFirstPlace(0);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [queuePosition]);

  // Contextual phrases based on queue position and time spent on first place
  const getContextualPhrases = (): string[] => {
    if (queuePosition === 1) {
      if (secAtFirstPlace > 12) {
        return FUNNY_PHRASES_STALLING;
      } else {
        return FUNNY_PHRASES_CELEBRATING;
      }
    } else if (queuePosition <= 15) {
      return FUNNY_PHRASES_ALMOST;
    } else {
      return FUNNY_PHRASES_WAITING;
    }
  };

  // Sync general celebration when it becomes user's turn
  useEffect(() => {
    if (queuePosition === 1 && secAtFirstPlace === 0) {
      // Trigger instant simultaneous celebration jump for ALL queue avatars!
      const celebration: Record<number, AvatarReaction> = {};
      avatars.forEach(av => {
        celebration[av.id] = {
          jump: true,
          spin: av.id % 2 === 0,
          shake: false,
          sleep: false,
          heart: true,
          rock: false,
          phrase: av.isUser ? "MINHA VEZ! 🥳🎉" : "SUA VEZ! VAI! 🎉",
          emojis: [
            { char: "🎉", angle: -25, delay: 0 },
            { char: "✨", angle: 25, delay: 100 },
            { char: "🎫", angle: 0, delay: 200 }
          ],
          customColor: "linear-gradient(135deg, #a855f7 0%, #ec4899 100%)",
          customColorHead: "linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)"
        };
      });
      setReactions(celebration);

      // Revert back to normal after 6.5 seconds (giving more time to read!)
      const timeout = setTimeout(() => {
        setReactions({});
      }, 6500);

      return () => clearTimeout(timeout);
    }
  }, [queuePosition]);

  const handleAvatarClick = (id: number, isAuto: boolean = false) => {
    // Check if avatar is already reacting (ignore click to prevent double animations)
    if (reactions[id] && !isAuto) return;

    const phrasesList = getContextualPhrases();
    const phrase = phrasesList[Math.floor(Math.random() * phrasesList.length)];
    
    // Choose random floating emojis
    const numEmojis = Math.floor(Math.random() * 3) + 4;
    const emojis = Array.from({ length: numEmojis }).map((_, idx) => ({
      char: EMOJI_POOL[Math.floor(Math.random() * EMOJI_POOL.length)],
      angle: Math.floor(Math.random() * 90) - 45,
      delay: idx * 90,
    }));

    // Neon color gradients
    const headGradients = [
      { start: "#ff9a9e", end: "#fecfef" },
      { start: "#a1c4fd", end: "#c2e9fb" },
      { start: "#84fab0", end: "#8fd3f4" },
      { start: "#f6d365", end: "#fda085" },
      { start: "#cd9cf2", end: "#f6f3ff" },
      { start: "#f857a6", end: "#ff5858" },
      { start: "#ff0844", end: "#ffb199" },
      { start: "#182848", end: "#4b6cb7" },
    ];
    const bodyGradients = [
      { start: "#f6f3ff", end: "#7f00ff" },
      { start: "#4facfe", end: "#00f2fe" },
      { start: "#11998e", end: "#38ef7d" },
      { start: "#ff5e62", end: "#ff9966" },
      { start: "#ec4899", end: "#f43f5e" },
      { start: "#f59e0b", end: "#d97706" },
      { start: "#a855f7", end: "#e0f7fa" },
      { start: "#00c6ff", end: "#0072ff" },
    ];

    const idx = Math.floor(Math.random() * headGradients.length);
    const customColorHead = `linear-gradient(135deg, ${headGradients[idx].start} 0%, ${headGradients[idx].end} 100%)`;
    const customColor = `linear-gradient(135deg, ${bodyGradients[idx].start} 0%, ${bodyGradients[idx].end} 100%)`;

    // Choose movement style
    const rand = Math.random();
    const jump = rand < 0.28;
    const spin = rand >= 0.28 && rand < 0.48;
    const shake = rand >= 0.48 && rand < 0.65;
    const sleep = rand >= 0.65 && rand < 0.76;
    const heart = rand >= 0.76 && rand < 0.88;
    const rock = rand >= 0.88;

    // Impatience override: if they are stalling, avatars will SHAKE/JUMP with anger!
    const isAngry = queuePosition === 1 && secAtFirstPlace > 12;
    const finalJump = isAngry ? true : jump;
    const finalShake = isAngry ? true : shake;
    const finalSleep = isAngry ? false : sleep;

    // Trigger reaction
    setReactions(prev => ({
      ...prev,
      [id]: {
        jump: finalJump,
        spin: isAngry ? false : spin,
        shake: finalShake,
        sleep: finalSleep,
        heart: isAngry ? false : heart,
        rock: isAngry ? false : rock,
        phrase: finalSleep ? "Zzz... 😴" : heart ? "Amo essa banda! 💖" : rock ? "Rock n' Roll! 🤘🔥" : phrase,
        emojis: finalSleep ? [{ char: "💤", angle: 10, delay: 0 }, { char: "💤", angle: 25, delay: 200 }, { char: "😴", angle: -15, delay: 400 }] : heart ? [{ char: "💖", angle: -10, delay: 0 }, { char: "💘", angle: 20, delay: 150 }, { char: "🥰", angle: 0, delay: 300 }] : emojis,
        customColor: isAngry ? "linear-gradient(135deg, #ef4444 0%, #7f1d1d 100%)" : customColor, // Angry Red neon!
        customColorHead: isAngry ? "linear-gradient(135deg, #fca5a5 0%, #ef4444 100%)" : customColorHead,
      }
    }));

    // Patience points increment if clicked by user!
    if (!isAuto) {
      setPatiencePoints(prev => {
        const nextPoints = prev + 10;
        if (nextPoints >= 400) setAchievement("Lenda do FilaVibe 👑🔥");
        else if (nextPoints >= 250) setAchievement("Campeão da Espera 🏆");
        else if (nextPoints >= 120) setAchievement("Sobrevivente do Crédito 💳");
        else if (nextPoints >= 50) setAchievement("Zen da Fila 🧘‍♂️");
        return nextPoints;
      });
    }

    // Reset reaction state back to standard after 6.5 seconds (more time to read!)
    setTimeout(() => {
      setReactions(prev => {
        const copy = { ...prev };
        delete copy[id];
        return copy;
      });
    }, 6500);
  };

  // Autoplay Spontaneous Reactions (Staggered every 3.2 seconds for ultra-dynamic chats!)
  useEffect(() => {
    const interval = setInterval(() => {
      // Pick a random avatar index that is not currently reacting
      const activeIds = avatars.map(a => a.id);
      const availableIds = activeIds.filter(id => !reactions[id]);
      
      if (availableIds.length > 0) {
        const randomId = availableIds[Math.floor(Math.random() * availableIds.length)];
        handleAvatarClick(randomId, true);
      }
    }, 3200);

    return () => clearInterval(interval);
  }, [reactions]);

  // SVG representation of a premium minimalist 3D avatar with glows
  const renderAvatarSVG = (isUser: boolean, animClass: string, avatarId: number) => {
    const reaction = reactions[avatarId];
    
    let jumpClass = "";
    if (reaction?.jump) {
      jumpClass = "animate-[bounce_0.6s_infinite]";
    } else if (reaction?.spin) {
      jumpClass = "animate-[spin_1s_ease-in-out]";
    } else if (reaction?.shake) {
      jumpClass = "animate-[shake_0.25s_infinite]";
    } else if (reaction?.sleep) {
      jumpClass = "opacity-75 origin-bottom rotate-12 transition-all";
    } else if (reaction?.heart) {
      jumpClass = "scale-110 animate-[pulse_0.8s_infinite]";
    } else if (reaction?.rock) {
      jumpClass = "animate-[bounce_0.3s_infinite] origin-bottom -skew-x-3";
    }

    const glowClass = isUser
      ? 'drop-shadow-[0_0_12px_rgba(170,240,209,0.7)]'
      : reaction?.customColor
      ? reaction.customColor.includes("#ef4444")
        ? 'drop-shadow-[0_0_12px_rgba(239,68,68,0.75)] animate-pulse'
        : 'drop-shadow-[0_0_12px_rgba(236,72,153,0.7)]'
      : 'drop-shadow-[0_0_4px_rgba(251,255,250,0.1)]';

    const headFill = reaction ? `url(#head-grad-custom-${avatarId})` : `url(#head-grad-${isUser ? 'user' : 'other'})`;
    const bodyFill = reaction ? `url(#body-grad-custom-${avatarId})` : `url(#body-grad-${isUser ? 'user' : 'other'})`;

    return (
      <svg
        className={`w-16 h-16 ${glowClass} ${animClass} ${jumpClass} transition-all duration-300 transform hover:scale-110 active:scale-90`}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Head Sphere */}
        <circle cx="32" cy="20" r="12" fill={headFill} />
        {/* Body Capsule with 3D slope */}
        <path
          d="M12 50C12 40.0589 20.0589 32 30 32H34C43.9411 32 52 40.0589 52 50V54H12V50Z"
          fill={bodyFill}
        />
        
        {/* Gradients */}
        <defs>
          {reaction && (
            <>
              <linearGradient id={`head-grad-custom-${avatarId}`} x1="20" y1="8" x2="44" y2="32" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="100%" stopColor={reaction.customColor.includes("#ef4444") ? "#ef4444" : "#ec4899"} />
              </linearGradient>
              <linearGradient id={`body-grad-custom-${avatarId}`} x1="12" y1="32" x2="52" y2="54" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor={reaction.customColor.includes("#ef4444") ? "#ef4444" : "#ff5858"} />
                <stop offset="100%" stopColor={reaction.customColor.includes("#ef4444") ? "#7f1d1d" : "#7f00ff"} />
              </linearGradient>
            </>
          )}
          <linearGradient id="head-grad-user" x1="20" y1="8" x2="44" y2="32" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#fbfffa" />
            <stop offset="50%" stopColor="#aaf0d1" />
            <stop offset="100%" stopColor="#2a6f57" />
          </linearGradient>
          <linearGradient id="head-grad-other" x1="20" y1="8" x2="44" y2="32" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#bfc9c2" />
            <stop offset="100%" stopColor="#323633" />
          </linearGradient>
          
          <linearGradient id="body-grad-user" x1="12" y1="32" x2="52" y2="54" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#aaf0d1" />
            <stop offset="100%" stopColor="#00513b" />
          </linearGradient>
          <linearGradient id="body-grad-other" x1="12" y1="32" x2="52" y2="54" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#323633" />
            <stop offset="100%" stopColor="#191c1a" />
          </linearGradient>
        </defs>
      </svg>
    );
  };

  return (
    <div className="w-full flex flex-col space-y-6 text-left">
      {/* Title Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
        <div>
          <h2 className="font-montserrat font-extrabold text-2xl tracking-tight text-primary">
            FilaVibe: Fila Virtual Inteligente
          </h2>
          <p className="text-xs text-on-surface-variant font-inter uppercase tracking-widest mt-0.5">
            Fila Virtual Inteligente para compra de ingressos
          </p>
        </div>

        {/* patience points badge */}
        {patiencePoints > 0 && (
          <div className="bg-surface-container-high px-3 py-1.5 border border-outline-variant/30 rounded-xl flex items-center gap-2 animate-[fadeSlideIn_0.3s_ease-out_forwards] shadow-lg">
            <span className="text-xs">🧘‍♂️</span>
            <div className="text-[10px] font-inter">
              <span className="text-on-surface-variant uppercase font-bold tracking-widest">Paciência:</span>
              <span className="font-montserrat font-extrabold text-primary ml-1.5">{patiencePoints} pts</span>
            </div>
            <span className="text-[9px] bg-primary-container text-surface px-1.5 py-0.5 rounded font-bold ml-1 font-montserrat uppercase">
              {achievement}
            </span>
          </div>
        )}
      </div>

      {/* Main Waitroom Queue Canvas Box */}
      <div className="glass-card p-6 md:p-8 flex flex-col space-y-8 relative overflow-hidden border-primary/10 shadow-2xl">
        {/* Decorative Grid Mesh Background */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(170,240,209,0.06),transparent)] pointer-events-none"></div>

        {/* Dynamic Positional Status Display (Seu Lugar) */}
        <div className="bg-surface-container-low/60 rounded-xl p-6 border border-outline-variant/20 relative z-10 flex flex-col space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="text-[10px] text-primary-container font-montserrat font-bold tracking-widest uppercase flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-primary-container pulse-glow-chip"></span>
                Seu Lugar na Fila
              </span>
              <div className="flex items-baseline space-x-2">
                <span className="text-3xl font-montserrat font-extrabold text-primary">
                  {queuePosition === 1 ? 'Sua Vez!' : `#${queuePosition}`}
                </span>
                <span className="text-xs text-on-surface-variant">
                  de {queueTotal} pessoas
                </span>
              </div>
            </div>

            <div className="space-y-1 text-left md:text-right">
              <span className="text-[10px] text-on-surface-variant font-inter tracking-widest uppercase block">
                Tempo Estimado
              </span>
              <span className="text-2xl font-montserrat font-extrabold text-secondary tracking-tight">
                {queuePosition === 1 ? 'Disponível' : `${waitTimeMin} min`}
              </span>
            </div>
          </div>

          {/* Progress Bar (Thin 4px with Mint Green gradient and a glow trailing the tip) */}
          <div className="w-full space-y-1.5">
            <div className="w-full h-1 bg-surface-container-highest rounded-full overflow-hidden relative">
              <div
                className="h-full bg-gradient-to-r from-primary-container/40 to-primary-container rounded-full transition-all duration-1000 relative shadow-mint-glow"
                style={{ width: `${progressPercent}%` }}
              >
                {/* Glowing tail dot */}
                <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-primary-container shadow-[0_0_10px_#aaf0d1]"></div>
              </div>
            </div>
            <div className="flex justify-between text-[10px] text-on-surface-variant font-semibold">
              <span>Aguardando</span>
              <span>Pronto para Compra</span>
            </div>
          </div>
        </div>

        {/* Intelligent Avatar Flow Grid (The Animated Queue) — overflow-visible for balloons pop priority */}
        <div className="relative bg-surface-container-low/40 rounded-xl p-8 border border-outline-variant/10 min-h-[255px] flex items-center justify-center overflow-visible z-20">
          {/* Subtle connecting lines */}
          <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-[1px] bg-gradient-to-r from-transparent via-outline-variant/20 to-transparent pointer-events-none"></div>
          
          <div className="grid grid-cols-3 gap-x-8 gap-y-8 relative z-10 w-full max-w-lg mx-auto">
            {avatars.map((av) => {
              const currentPlace = queuePosition + av.posOffset;
              const reaction = reactions[av.id];
              
              // Only render if place is greater than 0
              if (currentPlace <= 0) return <div key={av.id} className="w-16 h-16"></div>;

              return (
                <div
                  key={av.id}
                  onClick={() => handleAvatarClick(av.id)}
                  className="flex flex-col items-center group relative cursor-pointer select-none"
                >
                  {/* Floating Speech Bubble with absolute z-50 stack priority */}
                  {reaction?.phrase && (
                    <div className="absolute -top-16 z-50 bg-[#161917]/95 border border-primary-container/40 text-primary text-[9px] py-2 px-3 rounded-lg shadow-[0_6px_25px_rgba(0,0,0,0.7)] w-36 text-center font-inter animate-[fadeSlideIn_0.2s_ease-out_forwards] pointer-events-none leading-tight border-glow">
                      <div className="absolute bottom-[-4px] left-1/2 -translate-x-1/2 w-2 h-2 bg-[#161917] border-r border-b border-primary-container/40 rotate-45"></div>
                      {reaction.phrase}
                    </div>
                  )}

                  {/* Flying Emojis Emitter */}
                  {reaction?.emojis && (
                    <div className="absolute inset-0 pointer-events-none z-30 overflow-visible">
                      {reaction.emojis.map((emoji, index) => (
                        <span
                          key={index}
                          className="absolute text-base select-none animate-[emojiFly_1.6s_ease-out_forwards]"
                          style={{
                            left: '35%',
                            top: '-20%',
                            animationDelay: `${emoji.delay}ms`,
                            transformOrigin: 'bottom center',
                            ['--fly-angle' as any]: `${emoji.angle}px`,
                          }}
                        >
                          {emoji.char}
                        </span>
                      ))}
                    </div>
                  )}

                  {/* Floating tooltip on hover */}
                  {!reaction?.phrase && (
                    <div className="absolute -top-12 z-30 scale-0 group-hover:scale-100 bg-[#212423] border border-outline-variant/30 text-primary text-[10px] font-bold py-1.5 px-3 rounded shadow-xl transition-all duration-200 pointer-events-none w-24 text-center font-montserrat tracking-wide">
                      {av.isUser ? 'Você' : `Posição: #${currentPlace}`}
                    </div>
                  )}

                  {/* Render Avatar */}
                  {renderAvatarSVG(!!av.isUser, av.animClass, av.id)}

                  {/* User Label / Position chip */}
                  {av.isUser ? (
                    <span className="mt-2.5 bg-primary-container text-surface text-[9px] font-extrabold tracking-widest px-2.5 py-0.5 rounded uppercase font-montserrat pulse-glow-chip">
                      Você
                    </span>
                  ) : (
                    <span className="mt-2.5 text-on-surface-variant/70 text-[9px] font-bold font-inter tracking-wide transition-colors group-hover:text-primary">
                      #{currentPlace}
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Waitroom CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 pt-2 relative z-10">
          <button
            onClick={leaveQueue}
            className="flex-1 py-3.5 border border-outline-variant/50 hover:bg-surface-container-high/60 text-on-surface font-montserrat font-bold text-xs uppercase tracking-widest rounded transition-all active:scale-95 text-center"
          >
            Desistir / Sair da Fila
          </button>
          
          <button
            onClick={proceedToCheckout}
            disabled={queuePosition > 1}
            className={`flex-1 py-3.5 rounded font-montserrat font-bold text-xs uppercase tracking-widest text-center transition-all duration-300 ${
              queuePosition <= 1
                ? 'bg-primary-container text-surface hover:scale-105 active:scale-95 shadow-mint-glow hover:shadow-[0_0_20px_rgba(170,240,209,0.4)]'
                : 'bg-surface-container-highest text-on-surface-variant/40 border border-outline-variant/10 cursor-not-allowed'
            }`}
          >
            Comprar Ingressos
          </button>
        </div>
      </div>

      {/* Show Details Summary card */}
      <div className="glass-card p-5 border-outline-variant/15 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-on-surface-variant">
        <div className="flex items-center space-x-3 w-full md:w-auto">
          <img
            className="w-12 h-12 object-cover rounded border border-outline-variant/30"
            alt={selectedShow.title}
            src={selectedShow.image}
          />
          <div className="text-left">
            <span className="text-[10px] text-secondary font-bold font-montserrat uppercase tracking-wider block">
              RESERVANDO INGRESSO PARA:
            </span>
            <h4 className="font-montserrat font-bold text-sm text-primary leading-tight">
              {selectedShow.title}
            </h4>
            <p className="text-[11px] font-inter text-on-surface-variant mt-0.5">
              {selectedShow.artist} • {selectedShow.location}
            </p>
          </div>
        </div>
        <div className="text-left md:text-right w-full md:w-auto pt-3 md:pt-0 border-t md:border-t-0 md:pl-4 border-outline-variant/10 flex justify-between md:flex-col gap-1">
          <span className="text-[10px] uppercase font-bold tracking-widest">Preço Unidade:</span>
          <span className="text-primary font-montserrat font-extrabold text-sm">{selectedShow.price}</span>
        </div>
      </div>
    </div>
  );
};

export default QueueMonitor;
