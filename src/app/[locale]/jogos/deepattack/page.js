import { setRequestLocale } from "next-intl/server";
import { pageAlternates, siteName } from "@/lib/seo";
import GameInfo from "@/components/GameInfo";
import AdBanner from "@/components/AdBanner";
import GameClient from "./GameClient";
import JsonLd from "@/components/JsonLd";

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const isPt = locale === "pt";
  return {
    title: isPt
      ? "Deep Attack — Jogo de Nave Espacial Online Grátis | Acerte a Mosca"
      : "Deep Attack — Free Online Space Shooter | Nailed The Fly",
    description: isPt
      ? "Pilote sua nave pelo corredor espacial, destrua aliens e sobreviva! Jogo estilo River Raid online grátis no navegador, sem download."
      : "Pilot your ship through the space corridor, destroy aliens and survive! River Raid-style free online browser game, no download needed.",
    keywords: isPt
      ? ["deep attack", "jogo de nave", "space shooter", "river raid online", "nave espacial online grátis", "jogo de tiro online"]
      : ["deep attack", "space shooter", "river raid style", "vertical scrolling shooter", "free browser game online"],
    alternates: pageAlternates(locale, "/jogos/deepattack"),
    openGraph: {
      type: "website",
      siteName: siteName(locale),
      locale: isPt ? "pt_BR" : "en_US",
      title: isPt ? "Deep Attack — Nave Espacial Online Grátis" : "Deep Attack — Free Online Space Shooter",
      description: isPt
        ? "Destrua aliens e sobreviva no corredor espacial! Estilo River Raid, grátis no navegador."
        : "Destroy aliens and survive the space corridor! River Raid-style, free in browser.",
      url: isPt
        ? "https://acerteamosca.com.br/jogos/deepattack"
        : "https://nailedthefly.com/jogos/deepattack",
    },
  };
}

function buildJsonLd(locale) {
  const isPt = locale === "pt";
  return {
    "@context": "https://schema.org",
    "@type": "VideoGame",
    name: "Deep Attack",
    description: isPt
      ? "Pilote sua nave pelo corredor espacial, destrua aliens e sobreviva! Jogo estilo River Raid online grátis."
      : "Pilot your ship through the space corridor, destroy aliens and survive! Free online River Raid-style game.",
    url: isPt
      ? "https://acerteamosca.com.br/jogos/deepattack"
      : "https://nailedthefly.com/jogos/deepattack",
    genre: ["Arcade", "Shooter"],
    gamePlatform: "Web Browser",
    operatingSystem: "Any",
    applicationCategory: "Game",
    inLanguage: isPt ? "pt-BR" : "en",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: isPt ? "BRL" : "USD",
      availability: "https://schema.org/InStock",
    },
    publisher: {
      "@type": "Organization",
      name: isPt ? "Acerte a Mosca" : "Nailed The Fly",
      url: isPt ? "https://acerteamosca.com.br" : "https://nailedthefly.com",
    },
  };
}

const content = {
  pt: {
    title: "Sobre o Deep Attack",
    intro:
      "Deep Attack é um jogo de nave espacial com scrolling vertical — o cenário rola para baixo enquanto sua nave avança pelo corredor. Destrua aliens, desvie de obstáculos e sobreviva o máximo possível. Totalmente online e grátis no navegador, sem precisar baixar nada. A inspiração vem diretamente do clássico arcade River Raid, transportado para o espaço.",
    details: [
      {
        summary: "Como jogar",
        body: [
          "Sua nave avança automaticamente enquanto o corredor espacial rola em sua direção. Você controla o movimento lateral e os tiros, que saem retos para cima. As paredes do corredor apenas seguram a nave, que não consegue atravessá-las. A partida acaba ao bater num inimigo ou num asteroide, ou quando a energia chega a zero. Há quatro tipos de ameaça: inimigos vermelhos, que caem com um tiro; laranja, que fazem zigue-zague; roxos, maiores, que aguentam três tiros; e asteroides cinza, que não quebram e precisam ser desviados.",
          "Como no River Raid, a energia da nave cai sem parar: se chegar a zero, a partida acaba. As cápsulas verdes que descem pelo corredor recarregam a energia, então vale ir buscá-las. Com a distância, o corredor rola mais rápido, os inimigos aparecem com mais frequência e os tipos mais resistentes ficam mais comuns. O objetivo é ir o mais longe possível e bater o seu próprio recorde.",
        ],
      },
      {
        summary: "Controles",
        body: [
          "No computador, use as setas esquerda e direita para mover a nave lateralmente e a barra de espaço para atirar. No celular ou tablet aparecem os botões ◀ e ▶ para o movimento, o botão FIRE e uma chave de tiro automático (AUTO-FIRE), que deixa o polegar livre para desviar.",
          "O controle é responsivo e direto — sem complicações extras. O desafio vem da velocidade crescente do jogo, não da complexidade dos controles.",
        ],
      },
      {
        summary: "Dicas e estratégias",
        body: [
          "Os inimigos surgem em posições sorteadas, então não adianta decorar um padrão: o que funciona é ler a tela cedo. Como os tiros sobem em linha reta, posicione a nave embaixo do alvo antes de atirar, e com os inimigos em zigue-zague espere o momento em que eles cruzam a sua linha.",
          "Priorize eliminar os inimigos que ameaçam sua trajetória em vez de perseguir pontuação isolada, e não gaste tiros nos asteroides. Fique de olho na barra de energia: quando ela estiver baixa, vale arriscar um desvio para pegar a próxima cápsula verde. Nas partes estreitas do corredor a nave fica presa entre as paredes: use esse espaço para desviar de asteroides e inimigos, porque é o choque com eles — ou a energia no zero — que acaba com a partida.",
        ],
      },
      {
        summary: "Origem do gênero",
        body: [
          "Deep Attack é uma homenagem ao River Raid, lançado pela Activision em 1982. O jogo foi criado por Carol Shaw, pioneira da indústria e uma das primeiras mulheres contratadas como designer de videogames numa grande publisher. No River Raid, você pilota um avião de combate por um rio, atirando em barcos e helicópteros e parando em postos de combustível para não ficar sem energia.",
          "River Raid foi um dos primeiros jogos com geração procedural de fases — os cenários eram quase infinitos, criados por um algoritmo simples mas eficiente. A mecânica foi revolucionária para a época e influenciou toda uma geração de shooters de scrolling vertical. Deep Attack adapta essa fórmula clássica para o espaço sideral, trazendo o espírito do arcade dos anos 80 para o navegador moderno como jogo online grátis.",
        ],
      },
    ],
  },
  en: {
    title: "About Deep Attack",
    intro:
      "Deep Attack is a vertical-scrolling space shooter — the scenery scrolls downward while your ship flies forward through the corridor. Destroy aliens, dodge obstacles and survive as long as possible. Completely free to play online in any browser, no download required. The inspiration comes directly from the classic arcade game River Raid, transported into outer space.",
    details: [
      {
        summary: "How to play",
        body: [
          "Your ship advances automatically while the space corridor scrolls toward you. You control sideways movement and shooting, and your shots fly straight up. The corridor walls only hold the ship in: it cannot pass through them. The run ends when you hit an enemy or an asteroid, or when energy reaches zero. There are four kinds of threat: red enemies that go down in one shot; orange ones that zigzag; bigger purple ones that take three shots; and grey asteroids that cannot be destroyed and must be dodged.",
          "As in River Raid, your ship's energy drains constantly: if it hits zero, the run is over. The green capsules drifting down the corridor refill it, so it pays to go and grab them. The further you go, the faster the corridor scrolls, the more often enemies appear and the more common the tougher types become. The goal is to get as far as you can and beat your own high score.",
        ],
      },
      {
        summary: "Controls",
        body: [
          "On desktop, use the left and right arrow keys to move your ship sideways and the spacebar to fire. On mobile or tablet you get ◀ and ▶ buttons for movement, a FIRE button and an AUTO-FIRE toggle that frees your thumb for dodging.",
          "Controls are responsive and straightforward — no extra complexity. The challenge comes from the game's increasing speed, not from difficult inputs.",
        ],
      },
      {
        summary: "Tips and strategies",
        body: [
          "Enemies spawn at random positions, so memorising a pattern does not help: what works is reading the screen early. Since your shots go straight up, line your ship up under the target before firing, and with zigzagging enemies wait for the moment they cross your line.",
          "Prioritize eliminating enemies that threaten your path rather than chasing isolated points, and don't waste shots on asteroids. Keep an eye on the energy bar: when it is low, it is worth a detour to grab the next green capsule. In the narrow parts of the corridor the ship is held between the walls: use that space to dodge asteroids and enemies, because it is colliding with them — or running out of energy — that ends the run.",
        ],
      },
      {
        summary: "Origin of the genre",
        body: [
          "Deep Attack is a tribute to River Raid, released by Activision in 1982. The game was created by Carol Shaw, an industry pioneer and one of the first women hired as a video game designer at a major publisher. In River Raid you pilot a combat jet along a river, shooting boats and helicopters while stopping at fuel depots to avoid running out of energy.",
          "River Raid was one of the first games to feature procedurally generated levels — the stages were quasi-infinite, produced by a simple but effective algorithm. The mechanic was revolutionary for its time and influenced an entire generation of vertical-scrolling shooters. Deep Attack adapts that classic formula to outer space, bringing the spirit of 1980s arcade gaming into the modern browser as a free online game.",
        ],
      },
    ],
  },
};

export default async function DeepAttackPage({ params }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const jsonLd = buildJsonLd(locale);

  return (
    <>
      <JsonLd data={jsonLd} />
      <GameClient />
      <GameInfo slug="deepattack" content={content} locale={locale} />
      <AdBanner placement="game_footer" />
    </>
  );
}
