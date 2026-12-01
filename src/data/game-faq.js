// Perguntas frequentes de cada jogo, mostradas no fim do texto editorial
// (src/components/GameInfo.jsx) e publicadas como FAQPage no JSON-LD.
//
// Auditoria AdSense de 01/12/2026 ("conteúdo de baixo valor"): as páginas de
// jogo já tinham como jogar, controles, dicas e origem, mas nada respondia às
// dúvidas práticas de quem chega pela busca. Cada resposta aqui foi conferida
// no código do jogo (modos, controles, fases, o que fica salvo no navegador).
// Confira sempre no .jsx do jogo, nunca no guia antigo da página: o CR de
// 01/12/2026 achou respostas copiadas de guias que o código desmentia
// (Acerte a Mosca, Pong, Ships, Jacaré, 2048, Bubble Shooter, Deep Attack e
// 3INVADER). tests/conteudo-fatos.test.mjs trava esses fatos.
// Nada de afirmação genérica repetida em todos os jogos: o que vale para o
// site inteiro (cadastro, celular, instalar o app) mora em /faq.
//
// Sem import nenhum de propósito: os testes carregam este arquivo direto.

export const GAME_FAQ = {
  acerteamosca: {
    pt: [
      { q: "Quanto tempo dura uma partida de Acerte a Mosca?", a: "Uma rodada dura 30 segundos, contados desde o início da partida; quando o relógio zera, o jogo acaba e mostra a sua pontuação. É um jogo para partidas rápidas: dá para jogar uma rodada inteira na fila do mercado e outra logo em seguida para tentar bater o próprio recorde." },
      { q: "O que é o combo e por que ele importa tanto?", a: "O combo é a sequência de acertos sem nenhum clique errado. Cada acerto vale 100 pontos multiplicados pelo combo, até o limite de 10×, e um pouco mais quando a mosca está voando lá no fundo da tela. Qualquer clique que não acerta a mosca zera o combo na hora, inclusive o que passa raspando e só a faz desviar. Por isso vale mais esperar o momento certo do que sair clicando." },
      { q: "Por que fica mais difícil com o passar do tempo?", a: "Porque a mosca acelera. Há uma mosca só na tela, e a velocidade dela cresce conforme o relógio corre: no fim da rodada ela voa mais de quatro vezes mais rápido do que no começo. Ela nunca vai embora; depois de cada acerto, foge em disparada por um instante e volta a voar pela tela." },
      { q: "Preciso acertar a mosca com precisão?", a: "Precisa de alguma. O acerto só conta quando o clique ou o toque cai sobre a mosca, e o alvo fica menor quando ela voa para o fundo da tela. Um clique perto, mas fora dela, faz a mosca desviar e conta como erro. No celular, basta tocar; no computador, clicar." },
    ],
    en: [
      { q: "How long does a round of Nailed the Fly last?", a: "A round lasts 30 seconds, counted from the start of the match; when the clock hits zero the game ends and shows your score. It is built for quick sessions: you can play a whole round while waiting in line and go again right away to beat your own record." },
      { q: "What is the combo and why does it matter?", a: "The combo is your streak of hits without a single missed click. Each hit is worth 100 points times the combo, up to 10×, plus a little more when the fly is deep in the background. Any click that misses the fly resets the combo at once, including a near miss that only makes it dodge. That is why waiting for the right moment beats clicking around." },
      { q: "Why does it get harder over time?", a: "Because the fly speeds up. There is a single fly on screen, and it gets faster as the clock runs: by the end of the round it flies more than four times as fast as at the start. It never leaves; after each hit it darts away for a moment and then keeps buzzing around the screen." },
      { q: "Do I need precise aim?", a: "Some. A hit only counts when your click or tap lands on the fly, and the target gets smaller when it flies into the background. A click that is close but off the fly makes it dodge and counts as a miss. On a phone just tap; on a computer, click." },
    ],
  },
  pong: {
    pt: [
      { q: "Quais modos de jogo o Pong tem?", a: "Três: contra a CPU, com dificuldade fácil, média ou difícil; local, com dois jogadores no mesmo teclado (disponível no computador); e online, em que você cria uma sala ou entra na de outra pessoa com o código da sala e joga em tempo real. Vence quem fizer 10 pontos primeiro." },
      { q: "Como jogar Pong online com um amigo?", a: "Escolha o modo online, crie uma sala e passe o código para o seu amigo. Ele entra na sala digitando o código, e a partida começa quando os dois estão conectados. Não é preciso instalar nada: os dois jogam pelo navegador, no computador ou no celular." },
      { q: "Como mudar o ângulo da bola?", a: "O ponto da raquete em que a bola bate define a saída: no centro ela volta mais reta, nas pontas sai mais inclinada para o lado. A cada rebatida a bola também fica um pouco mais rápida. Rebater com a ponta é a forma mais eficaz de tirar o adversário do lugar." },
      { q: "Quais são os controles do Pong?", a: "As raquetes ficam embaixo e em cima da tela e andam para os lados. No computador, contra a CPU, use A e D para mover e S para sacar; no modo local, o segundo jogador usa ← e → e saca com ↑. Online, cada um joga no próprio aparelho com ← e → e saca com ↑. No celular aparecem três botões na tela: ◀ e ▶ para mover e ▲ para sacar." },
    ],
    en: [
      { q: "Which game modes does Pong have?", a: "Three: against the CPU, with easy, medium or hard difficulty; local, with two players on the same keyboard (available on desktop); and online, where you create a room or join someone else's with the room code and play in real time. The first to 10 points wins." },
      { q: "How do I play Pong online with a friend?", a: "Pick online mode, create a room and send the code to your friend. They join by typing the code, and the match starts once both are connected. Nothing to install: both of you play in the browser, on desktop or mobile." },
      { q: "How do I change the ball's angle?", a: "Where the ball hits your paddle decides how it leaves: the centre sends it back straighter, the ends send it off at a sharper sideways angle. The ball also gets a little faster with every hit. Hitting with the end of the paddle is the most effective way to pull your opponent out of position." },
      { q: "What are the controls in Pong?", a: "The paddles sit at the bottom and top of the screen and move sideways. On a computer, against the CPU, use A and D to move and S to serve; in local mode the second player uses ← and → and serves with ↑. Online, each player uses ← and → on their own device and serves with ↑. On a phone three on-screen buttons appear: ◀ and ▶ to move and ▲ to serve." },
    ],
  },
  ships: {
    pt: [
      { q: "Qual é o objetivo do Ships?", a: "Acertar a nave adversária antes de ser acertado, dentro de uma arena cheia de paredes. Cada acerto vale um ponto, e vence quem chegar a 10. Os tiros não somem na primeira parede: eles ricocheteiam, e é aí que mora a estratégia." },
      { q: "Meu próprio tiro pode me acertar?", a: "Não. O tiro só acerta a nave adversária, mesmo depois de ricochetear. Em compensação, cada nave tem um tiro por vez na tela: ele ricocheteia até duas vezes e some na batida seguinte ou depois de percorrer certa distância, e só então dá para atirar de novo. Errar custa tempo." },
      { q: "Posso jogar Ships sozinho?", a: "Sim. Há o modo contra a CPU, com dificuldade fácil, média ou difícil, além do modo local para duas pessoas no mesmo teclado (no computador) e do online. A CPU é um bom jeito de treinar os ricochetes antes de enfrentar outra pessoa." },
      { q: "Quais são os controles do Ships?", a: "A nave anda como um tanque. No computador, contra a CPU, A e D giram a nave, W acelera para a frente, S dá ré, e Espaço ou F atira. No modo local, o segundo jogador usa as setas e atira com Enter ou /. Online, cada um no seu aparelho pode usar WASD ou as setas. No celular aparecem um direcional analógico e o botão FIRE." },
    ],
    en: [
      { q: "What is the goal in Ships?", a: "Hit the enemy ship before it hits you, inside an arena full of walls. Each hit is worth one point, and the first to 10 wins. Shots do not vanish at the first wall: they ricochet, and that is where the strategy lives." },
      { q: "Can my own shot hit me?", a: "No. Your shot only hits the enemy ship, even after it ricochets. On the other hand, each ship has one shot on screen at a time: it bounces up to twice and disappears on the next bounce or after travelling a set distance, and only then can you fire again. Missing costs you time." },
      { q: "Can I play Ships alone?", a: "Yes. There is a mode against the CPU, with easy, medium or hard difficulty, as well as a local mode for two people on one keyboard (on desktop) and online play. The CPU is a good way to practise ricochets before facing another person." },
      { q: "What are the controls in Ships?", a: "The ship drives like a tank. On a computer, against the CPU, A and D rotate the ship, W moves forward, S reverses, and Space or F fires. In local mode the second player uses the arrow keys and fires with Enter or /. Online, each player can use WASD or the arrows on their own device. On a phone you get an analogue stick and a FIRE button." },
    ],
  },
  wordle: {
    pt: [
      { q: "O Wordle BR tem uma palavra por dia?", a: "Não. Aqui cada partida sorteia uma palavra nova da lista, então você pode jogar quantas vezes quiser no mesmo dia, sem esperar o dia seguinte." },
      { q: "O que significam as cores das letras?", a: "Verde: a letra está na palavra e na posição certa. Amarelo: a letra está na palavra, mas em outra posição. Cinza: a letra não faz parte da palavra. O teclado também guarda essas cores, para você não repetir letras já descartadas." },
      { q: "Qual é uma boa primeira palavra?", a: "Uma palavra com vogais diferentes e sem letras repetidas, porque ela testa o maior número de letras comuns de uma vez. Na segunda tentativa, use consoantes que ainda não apareceram em vez de repetir as da primeira." },
      { q: "Quantas tentativas eu tenho?", a: "Seis tentativas para descobrir uma palavra de cinco letras. Cada palpite precisa ser uma palavra de cinco letras; o feedback de cores aparece assim que você confirma." },
    ],
    en: [
      { q: "Is there one word per day?", a: "No. Here every match draws a new word from the list, so you can play as many times as you like on the same day instead of waiting for tomorrow." },
      { q: "What do the letter colours mean?", a: "Green: the letter is in the word, in the right spot. Yellow: the letter is in the word, but somewhere else. Grey: the letter is not in the word. The keyboard keeps those colours too, so you do not reuse letters you already ruled out." },
      { q: "What is a good first word?", a: "A word with different vowels and no repeated letters, because it tests the largest number of common letters at once. On the second guess, use consonants that have not shown up yet instead of repeating the first ones." },
      { q: "How many guesses do I get?", a: "Six guesses to find a five-letter word. Each guess must be a five-letter word; the colour feedback appears as soon as you confirm." },
    ],
  },
  memory: {
    pt: [
      { q: "Quais modos o Jogo da Memória tem?", a: "O modo clássico, em que você encontra todos os pares com o menor número de tentativas; o modo desafio, com 60 segundos para achar o máximo de pares; e o multiplayer online, em que dois jogadores se revezam e vence quem fizer mais pares." },
      { q: "Existe nível de dificuldade?", a: "Sim: fácil, médio e difícil. O que muda é o tamanho do tabuleiro: 6 pares no fácil, 8 no médio e 12 no difícil. Mais cartas significam mais posições para guardar de cabeça." },
      { q: "Qual a melhor técnica para memorizar as cartas?", a: "Pense em posições, não em imagens soltas: associe cada figura a um lugar do tabuleiro (\"a estrela está no canto de cima\"). Explore primeiro bordas e cantos, que são mais fáceis de lembrar, e nunca vire uma carta ao acaso quando já conhece um par." },
      { q: "Como funciona o multiplayer online?", a: "Um jogador cria a sala e passa o código; o outro entra com esse código. Os dois veem o mesmo tabuleiro e jogam em turnos; o placar de pares de cada um aparece no topo e vence quem fizer mais pares." },
    ],
    en: [
      { q: "Which modes does the Memory Game have?", a: "Classic mode, where you find every pair in as few tries as possible; challenge mode, with 60 seconds to find as many pairs as you can; and online multiplayer, where two players take turns and whoever makes more pairs wins." },
      { q: "Are there difficulty levels?", a: "Yes: easy, medium and hard. What changes is the board size: 6 pairs on easy, 8 on medium and 12 on hard. More cards mean more positions to keep in your head." },
      { q: "What is the best way to memorise the cards?", a: "Think in positions, not isolated pictures: tie each picture to a spot on the board (\"the star is in the top corner\"). Explore the edges and corners first, which are easier to recall, and never flip a random card when you already know a pair." },
      { q: "How does online multiplayer work?", a: "One player creates a room and shares the code; the other joins with that code. Both see the same board and play in turns; each player's pair count shows at the top and whoever makes more pairs wins." },
    ],
  },
  "2048": {
    pt: [
      { q: "O jogo acaba quando eu chego no 2048?", a: "Sim. No modo solo, formar o bloco 2048 encerra a partida com vitória, e você pode começar outra. Antes disso, ela termina em derrota se o tabuleiro 4×4 ficar cheio sem nenhum movimento que junte dois blocos iguais." },
      { q: "Qual é a estratégia mais segura no 2048?", a: "Escolha um canto e mantenha o maior bloco sempre nele, montando uma fileira decrescente a partir dali (por exemplo 512, 256, 128…). Evite a direção que tira o bloco grande do canto: se ele está embaixo, deslizar para cima é o movimento que mais desorganiza o tabuleiro." },
      { q: "Como funciona a corrida multiplayer?", a: "Dois jogadores entram na mesma sala, com o código que um deles cria, e jogam cada um no seu tabuleiro ao mesmo tempo. Ganha quem formar o 2048 primeiro; se um dos dois ficar sem movimentos antes disso, o outro vence. Ali vale mais a velocidade do que a jogada perfeita." },
      { q: "Meu recorde no 2048 fica salvo?", a: "Sim: a melhor pontuação fica guardada no seu navegador. Se você limpar os dados do site ou trocar de aparelho, o recorde salvo localmente não vai junto." },
    ],
    en: [
      { q: "Does the game end when I reach 2048?", a: "Yes. In solo mode, making the 2048 tile ends the match with a win, and you can start another. Before that, it ends in a loss if the 4×4 board fills up with no move left that merges two equal tiles." },
      { q: "What is the safest strategy in 2048?", a: "Pick a corner and always keep your biggest tile there, building a descending row from it (for example 512, 256, 128…). Avoid the direction that pulls the big tile out of the corner: if it sits at the bottom, swiping up is the move that wrecks the board the most." },
      { q: "How does the multiplayer race work?", a: "Two players join the same room, using the code one of them creates, and each plays on their own board at the same time. Whoever makes 2048 first wins; if one of them runs out of moves before that, the other wins. Speed matters more than the perfect move." },
      { q: "Is my best score saved?", a: "Yes: your best score is stored in your browser. If you clear the site's data or switch devices, the locally saved record does not come along." },
    ],
  },
  bubbleshooter: {
    pt: [
      { q: "Quantas bolhas precisam se juntar para estourar?", a: "Três ou mais da mesma cor. Quando elas estouram, todas as bolhas que ficaram penduradas sem apoio também caem — é assim que nascem os combos grandes." },
      { q: "Como acertar um grupo escondido atrás de outras bolhas?", a: "Use as paredes laterais. A bolha ricocheteia como numa mesa de sinuca, e a linha pontilhada mostra a trajetória prevista, já com a batida na parede, antes de você atirar." },
      { q: "Quando o Bubble Shooter acaba?", a: "Quando as bolhas chegam à linha do canhão. A cada 5 tiros entra uma fileira nova por cima e empurra todas para baixo. Limpar a tela não encerra a partida: vale 500 pontos de bônus e um novo conjunto de bolhas aparece. Por isso vale derrubar cedo os grupos que sustentam muitas outras bolhas." },
      { q: "Quais são os controles do Bubble Shooter?", a: "O canhão gira e atira; não há mira com o mouse. No computador, ← e → giram o canhão e Espaço ou ↑ atira. No celular aparecem botões na tela para girar o canhão para cada lado e um botão para atirar." },
    ],
    en: [
      { q: "How many bubbles must connect to pop?", a: "Three or more of the same colour. When they pop, every bubble left hanging without support falls too — that is how big combos happen." },
      { q: "How do I reach a group hidden behind other bubbles?", a: "Use the side walls. The bubble ricochets like a pool ball, and the dotted line shows the predicted path, wall bounce included, before you shoot." },
      { q: "When does Bubble Shooter end?", a: "When the bubbles reach the cannon line. Every 5 shots a new row comes in at the top and pushes everything down. Clearing the screen does not end the match: it is worth a 500-point bonus and a fresh set of bubbles appears. That is why it pays to drop early the groups that hold up many other bubbles." },
      { q: "What are the controls in Bubble Shooter?", a: "The cannon rotates and fires; there is no mouse aiming. On a computer, ← and → rotate the cannon and Space or ↑ fires. On a phone, on-screen buttons rotate the cannon each way and a button fires." },
    ],
  },
  deepattack: {
    pt: [
      { q: "Que tipo de jogo é o Deep Attack?", a: "Um jogo de nave com rolagem vertical: o corredor espacial desce em sua direção e você controla o movimento lateral e os tiros. A inspiração é o River Raid, levado para o espaço — inclusive a energia que acaba se você não reabastecer." },
      { q: "Existe um fim de jogo?", a: "Não há fase final: o objetivo é ir o mais longe possível e bater o próprio recorde. A partida acaba ao encostar numa parede do corredor, ao bater num inimigo ou num asteroide, ou quando a energia, que cai sem parar, chega a zero. A nave não atravessa o muro: ela é presa no corredor, e o toque na parede encerra a partida. As cápsulas que descem pelo corredor recarregam a energia. Com a distância, o corredor rola mais rápido e os inimigos aparecem com mais frequência." },
      { q: "Como lidar com cada inimigo?", a: "Os tiros saem retos para cima, então posicione a nave embaixo do alvo. Os inimigos vermelhos caem com um tiro (10 pontos), os laranja fazem zigue-zague (20), os roxos, maiores, aguentam três tiros (50), e os asteroides cinza não quebram: só dá para desviar. Os inimigos surgem em posições sorteadas, então não adianta decorar um padrão." },
      { q: "Quais são os controles do Deep Attack?", a: "No computador, setas esquerda e direita para mover e barra de espaço para atirar. No celular aparecem os botões ◀ e ▶, o botão FIRE e uma chave de tiro automático (AUTO-FIRE). O melhor recorde fica salvo no navegador." },
    ],
    en: [
      { q: "What kind of game is Deep Attack?", a: "A vertical-scrolling ship game: the space corridor rolls towards you and you control sideways movement and shooting. The inspiration is River Raid, taken into space — including the energy that runs out if you do not refuel." },
      { q: "Does the game have an ending?", a: "There is no final stage: the goal is to get as far as you can and beat your own record. The run ends when you touch a corridor wall, hit an enemy or an asteroid, or when your energy, which drains constantly, hits zero. The ship cannot pass through the wall: it is held inside the corridor, and touching the wall ends the run. The capsules that drift down the corridor refill it. The further you go, the faster the corridor scrolls and the more often enemies appear." },
      { q: "How do I deal with each enemy?", a: "Shots fly straight up, so line your ship up under the target. Red enemies go down in one shot (10 points), orange ones zigzag (20), the bigger purple ones take three shots (50), and grey asteroids cannot be destroyed: just dodge them. Enemies spawn at random positions, so memorising a pattern does not help." },
      { q: "What are the controls in Deep Attack?", a: "On a computer, left and right arrows to move and the space bar to fire. On a phone you get ◀ and ▶ buttons, a FIRE button and an AUTO-FIRE toggle. Your best score is saved in the browser." },
    ],
  },
  jacare: {
    pt: [
      { q: "Como funciona o Jogo do Jacaré?", a: "É um jogo de travessia no estilo Frogger: você leva o jacaré por cinco faixas de rua — carro, caminhão, moto, outro carro e ônibus — e depois pelo rio, pulando em troncos e tartarugas, até uma das cinco casinhas no topo. Quando as cinco estão ocupadas, a fase avança e tudo fica mais rápido." },
      { q: "Quantas vidas eu tenho?", a: "Você começa com três. Ser atropelado, cair na água, entrar numa casinha já ocupada ou deixar acabar o tempo de cada vida (30 segundos; 25 a partir da fase 4) custa uma. A cada 1.000 pontos você ganha uma vida extra, até o máximo de cinco, e a partida acaba quando as vidas chegam a zero." },
      { q: "Qual é o segredo para atravessar o rio?", a: "Observe o ritmo de cada faixa antes de pular. No rio, espere o próximo tronco chegar perto em vez de pular no escuro e desconfie das tartarugas: uma das fileiras afunda de tempos em tempos, e elas piscam antes. A partir da fase 2, a ponta de alguns troncos leva um jacaré inimigo — encostar nele custa uma vida." },
      { q: "Por que o jogo se chama Jogo do Jacaré e não Frogger?", a: "Porque é uma versão própria, com um jacaré como protagonista, inspirada na mecânica de travessia que o Frogger popularizou nos fliperamas em 1981." },
    ],
    en: [
      { q: "How does the Alligator Game work?", a: "It is a Frogger-style crossing game: you guide the alligator across five road lanes — car, truck, motorbike, another car and bus — and then across the river, hopping onto logs and turtles, until you reach one of the five little homes at the top. Once all five are filled, the stage advances and everything speeds up." },
      { q: "How many lives do I have?", a: "You start with three. Getting hit, falling into the water, jumping into a home that is already taken or running out of the time each life gets (30 seconds; 25 from stage 4) costs one. Every 1,000 points earns an extra life, up to a maximum of five, and the run ends when you have none left." },
      { q: "What is the trick to crossing the river?", a: "Watch each lane's rhythm before you jump. On the river, wait for the next log to come close instead of jumping blind, and be wary of turtles: one of the rows dives from time to time, and they blink first. From stage 2, the end of some logs carries an enemy alligator — touching it costs a life." },
      { q: "Why is it called the Alligator Game and not Frogger?", a: "Because it is its own take, starring an alligator, inspired by the crossing mechanic Frogger made famous in arcades in 1981." },
    ],
  },
  tiroaoalvo: {
    pt: [
      { q: "O que é o Tiro ao Alvo?", a: "Um jogo de reflexo inspirado no tiro ao prato: dois canhões, um de cada lado, lançam pratos de argila, e você atira no lado certo quando o prato passa pela zona de tiro, no centro da tela. A partida tem três rodadas de dez pratos, e cada prato perdido zera a sua sequência de acertos; o jogo só termina no fim da terceira rodada." },
      { q: "Como melhorar a pontaria?", a: "Não há mira: o desafio é o tempo. Observe de qual canhão o prato saiu assim que ele é lançado e deixe o dedo pronto no lado certo. Acertos seguidos aumentam os pontos de cada prato até o 4º, e daí a pontuação por prato não sobe mais, então um tiro calmo vale mais que um chute apressado." },
      { q: "Meu recorde no Tiro ao Alvo fica salvo?", a: "Sim, a maior pontuação fica guardada no navegador do aparelho em que você jogou. Limpar os dados do site apaga esse recorde local." },
      { q: "Funciona no celular?", a: "Funciona: no celular aparecem dois botões, um de cada lado da tela. No computador, use a seta esquerda ou A para o lado esquerdo e a seta direita ou D para o lado direito." },
    ],
    en: [
      { q: "What is Target Shooting?", a: "A reflex game inspired by clay pigeon shooting: two launchers, one on each side, fire clay discs, and you shoot on the matching side when the disc crosses the firing zone in the centre of the screen. A match has three rounds of ten discs, and every missed disc resets your hit streak; the game only ends after the third round." },
      { q: "How do I improve my aim?", a: "There is no aiming: the challenge is timing. Notice which launcher fired the disc as soon as it leaves and keep your finger ready on that side. Consecutive hits raise the points per disc up to the 4th, and from then on the score per disc stops increasing, so a calm shot is worth more than a rushed one." },
      { q: "Is my high score saved?", a: "Yes, your best score is stored in the browser of the device you played on. Clearing the site's data erases that local record." },
      { q: "Does it work on a phone?", a: "It does: on a phone two buttons appear, one on each side of the screen. On a computer, use the left arrow or A for the left side and the right arrow or D for the right side." },
    ],
  },
  "batalha-naval": {
    pt: [
      { q: "Posso jogar Batalha Naval contra o computador?", a: "Sim. Há três níveis de CPU: fácil, médio e difícil. No fácil ele atira ao acaso; a partir do médio, deixa de atirar ao acaso e passa a caçar o resto de um navio assim que acerta uma parte dele." },
      { q: "Como jogar Batalha Naval online com um amigo?", a: "Escolha o modo online, crie uma sala e mande o código para a outra pessoa. Cada um posiciona a própria frota e os tiros se alternam em tempo real." },
      { q: "Qual é a melhor estratégia de tiro?", a: "Comece atirando em padrão de tabuleiro de xadrez, pulando uma casa: a frota tem sete navios e o menor ocupa duas casas, então esse padrão encontra qualquer um com metade dos tiros. Quando acertar, investigue as casas vizinhas até descobrir a direção do navio." },
      { q: "Onde posicionar meus navios?", a: "Evite padrões óbvios, como todos encostados na borda ou alinhados. Espalhe a frota pelo tabuleiro e deixe espaço entre os navios, para que um acerto não entregue o vizinho." },
    ],
    en: [
      { q: "Can I play Battleship against the computer?", a: "Yes. There are three CPU levels: easy, medium and hard. On easy it fires at random; from medium up it stops firing at random and hunts down the rest of a ship as soon as it hits part of it." },
      { q: "How do I play Battleship online with a friend?", a: "Pick online mode, create a room and send the code to the other person. Each player places their own fleet and shots alternate in real time." },
      { q: "What is the best firing strategy?", a: "Start with a checkerboard pattern, skipping every other square: the fleet has seven ships and the smallest covers two squares, so this pattern finds any of them with half the shots. Once you hit, probe the neighbouring squares until you learn the ship's direction." },
      { q: "Where should I place my ships?", a: "Avoid obvious patterns such as all of them along the edge or lined up. Spread the fleet across the board and leave space between ships so one hit does not give away its neighbour." },
    ],
  },
  brickbreaker: {
    pt: [
      { q: "Quantas fases tem o Brick Breaker?", a: "25 fases divididas em 5 mundos. Ao concluir um mundo, o próximo é liberado, e o jogo lembra no seu navegador até onde você chegou." },
      { q: "Para que servem os power-ups?", a: "Os blocos especiais soltam cápsulas ao serem quebrados, cada uma com o nome escrito: TRIPLE, STICKY, CANNON, BIG, FIRE, SHIELD e LIFE. Algumas duram alguns segundos, outras valem até você perder uma vida, e a LIFE dá uma vida extra, até o máximo de cinco. Pegue-as com a raquete — mas nunca deixe a bola cair só para alcançar uma delas." },
      { q: "Como controlar a direção da bola?", a: "O ponto da raquete em que a bola bate decide o ângulo: no centro ela sobe mais reta, nas pontas sai inclinada. Use as pontas para mandar a bola para os cantos e por trás das fileiras de blocos." },
      { q: "Meu progresso fica salvo?", a: "Fica no navegador: o maior mundo liberado, a fase mais alta e o recorde de pontos são guardados no aparelho. Em outro navegador ou depois de limpar os dados do site, o progresso começa do zero." },
    ],
    en: [
      { q: "How many stages does Brick Breaker have?", a: "25 stages split into 5 worlds. Finishing a world unlocks the next one, and the game remembers in your browser how far you got." },
      { q: "What are power-ups for?", a: "Special bricks drop capsules when they break, each with its name written on it: TRIPLE, STICKY, CANNON, BIG, FIRE, SHIELD and LIFE. Some last a few seconds, others last until you lose a life, and LIFE gives you an extra life, up to a maximum of five. Catch them with the paddle — but never let the ball drop just to reach one." },
      { q: "How do I control the ball's direction?", a: "Where the ball hits the paddle decides the angle: the centre sends it up straighter, the edges send it out at a slant. Use the edges to send the ball into the corners and behind rows of bricks." },
      { q: "Is my progress saved?", a: "In your browser: the furthest world unlocked, the highest stage and your best score are stored on the device. In another browser, or after clearing the site's data, progress starts over." },
    ],
  },
  "3invader": {
    pt: [
      { q: "Quantas fases e chefes o 3INVADER tem?", a: "25 fases em 5 mundos. A quinta fase de cada mundo é a do chefe — cinco chefes no total —, e depois dele a partida segue para o mundo seguinte." },
      { q: "Dá para escolher a dificuldade?", a: "Sim, entre quatro: Novato, Médio, Experiente e “Tá Maluco?”. Ela muda a resistência dos inimigos e dos chefes, a frequência dos tiros inimigos e a chance de cair power-up. O jogo lembra a sua escolha, assim como o volume da música e dos efeitos, no navegador." },
      { q: "Como sobreviver aos chefes?", a: "Você começa com 3 vidas, 5 bombas e 3 continues; ao continuar, volta na fase em que parou e mantém os pontos. Se os continues acabam, a partida encerra. Guarde bombas para os chefes: cada uma apaga todos os tiros inimigos da tela, causa dano em todos os inimigos e deixa a nave invulnerável por um instante." },
      { q: "Quais são os controles do 3INVADER?", a: "No computador, setas ou WASD movem a nave nas quatro direções, Espaço ou N atira e M solta uma bomba. No celular, arraste o dedo na tela para mover a nave — enquanto o dedo está na tela, ela atira sozinha — e use o botão de bomba." },
    ],
    en: [
      { q: "How many stages and bosses does 3INVADER have?", a: "25 stages across 5 worlds. The fifth stage of each world is the boss stage — five bosses in total — and after it the run moves on to the next world." },
      { q: "Can I choose the difficulty?", a: "Yes, from four: Rookie, Normal, Veteran and “Are You Crazy?”. It changes how tough enemies and bosses are, how often enemies shoot and how often power-ups drop. The game remembers your choice, along with music and sound effect volume, in your browser." },
      { q: "How do I survive the bosses?", a: "You start with 3 lives, 5 bombs and 3 continues; continuing puts you back on the stage where you fell and keeps your score. When the continues run out, the run is over. Save bombs for the bosses: each one wipes every enemy shot off the screen, damages every enemy and makes your ship invulnerable for a moment." },
      { q: "What are the controls in 3INVADER?", a: "On a computer, the arrow keys or WASD move the ship in four directions, Space or N fires and M drops a bomb. On a phone, drag your finger on the screen to move the ship — while your finger is down it fires on its own — and use the bomb button." },
    ],
  },
  kungfucastle: {
    pt: [
      { q: "O Kung Fu Castle já está completo?", a: "Ainda não: o jogo está em desenvolvimento ativo. Hoje ele tem cinco fases, cada uma com o seu chefe, e continua recebendo ajustes de arte, som e equilíbrio." },
      { q: "Quando o chefe da fase aparece?", a: "Depois que você derrota um número fixo de capangas na fase. O chefe tem mais vida e um golpe especial carregado — ele anuncia o golpe antes de soltar, e essa é a sua deixa para se afastar." },
      { q: "Como recuperar vida?", a: "A vida se recupera sozinha, devagar, com o tempo. Quando estiver com pouca energia, recue, esquive e deixe a barra subir antes de voltar para o meio dos inimigos. Você tem três vidas por partida." },
      { q: "Quais são os controles do Kung Fu Castle?", a: "No computador: setas ou A/D para andar (toque duplo para correr), seta para baixo ou S para agachar, espaço, seta para cima ou W para pular, Z ou N para soco e X ou M para chute. Um toque duplo para o lado oposto ao que você olha faz um mortal para trás, que serve de esquiva. No celular, use o direcional e os botões na tela." },
    ],
    en: [
      { q: "Is Kung Fu Castle finished?", a: "Not yet: the game is in active development. Today it has five stages, each with its own boss, and it keeps getting art, sound and balance tweaks." },
      { q: "When does the stage boss show up?", a: "After you defeat a set number of henchmen in the stage. The boss has more health and a charged special attack — it winds up before striking, and that is your cue to back off." },
      { q: "How do I recover health?", a: "Health slowly regenerates on its own over time. When you are low, back off, dodge and let the bar refill before diving back into the crowd. You have three lives per run." },
      { q: "What are the controls in Kung Fu Castle?", a: "On a computer: arrows or A/D to walk (double-tap to run), down arrow or S to crouch, space, up arrow or W to jump, Z or N to punch and X or M to kick. Double-tapping away from the direction you face performs a backflip that works as a dodge. On a phone, use the on-screen pad and buttons." },
    ],
  },
};

/** As perguntas de um jogo no idioma pedido (lista vazia se não houver). */
export function gameFaq(slug, locale) {
  const entry = GAME_FAQ[slug];
  if (!entry) return [];
  return (locale === "en" ? entry.en : entry.pt) ?? [];
}
