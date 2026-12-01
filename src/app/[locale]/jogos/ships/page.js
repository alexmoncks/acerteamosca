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
      ? "Ships — Batalha de Naves Online Grátis | Acerte a Mosca"
      : "Ships — Free Online Ship Battle Game | Nailed The Fly",
    description: isPt
      ? "Pilote sua nave por labirintos, ricocheteie tiros nas paredes e destrua a nave inimiga! Modo solo e multiplayer online grátis, sem download."
      : "Pilot your ship through labyrinths, ricochet shots off walls and destroy the enemy. Free online solo and multiplayer game, no download needed.",
    keywords: isPt
      ? ["ships", "jogo de naves", "batalha de naves", "naves multiplayer", "jogo de tiro online", "jogo online grátis"]
      : ["ships game", "ship battle online", "ricochet shooter", "top-down multiplayer", "free browser game"],
    alternates: pageAlternates(locale, "/jogos/ships"),
    openGraph: {
      type: "website",
      siteName: siteName(locale),
      locale: isPt ? "pt_BR" : "en_US",
      title: isPt ? "Ships — Batalha de Naves Online Grátis" : "Ships — Free Online Ship Battle",
      description: isPt
        ? "Ricocheteie tiros nas paredes e destrua a nave inimiga! Jogo online grátis."
        : "Ricochet shots off walls and destroy the enemy ship! Free online game.",
      url: isPt
        ? "https://acerteamosca.com.br/jogos/ships"
        : "https://nailedthefly.com/jogos/ships",
    },
  };
}

function buildJsonLd(locale) {
  const isPt = locale === "pt";
  return {
    "@context": "https://schema.org",
    "@type": "VideoGame",
    name: "Ships",
    description: isPt
      ? "Pilote sua nave por labirintos, ricocheteie tiros nas paredes e destrua a nave inimiga!"
      : "Pilot your ship through labyrinths, ricochet shots off walls and destroy the enemy ship!",
    url: isPt
      ? "https://acerteamosca.com.br/jogos/ships"
      : "https://nailedthefly.com/jogos/ships",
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
    title: "Sobre o Ships",
    intro:
      "Ships é um jogo de batalha de naves arcade com visão de cima (top-down). Você pilota uma nave por labirintos apertados e tenta destruir o adversário com tiros que ricocheteiam nas paredes. Disponível em modo solo e multiplayer online grátis, sem precisar baixar nada — jogue direto no navegador no celular ou computador.",
    details: [
      {
        summary: "Como jogar",
        body: [
          "Cada partida acontece numa arena fechada cheia de paredes. Sua nave anda como um tanque: gira para mirar, avança e dá ré. O objetivo é atingir a nave do oponente antes de ser atingido; cada acerto vale um ponto e vence quem chegar a 10. O detalhe que muda tudo é que os tiros não somem na primeira parede — eles ricocheteiam com ângulo de reflexão, como uma bola de bilhar, até duas vezes.",
          "No modo solo você enfrenta a CPU, escolhendo entre fácil, médio e difícil. No computador há também o modo local, para duas pessoas no mesmo teclado, e no multiplayer online você desafia outra pessoa em tempo real. Cada partida exige que você pense em geometria: não basta apontar para o inimigo, é preciso calcular os rebotes para acertar por onde ele menos espera.",
        ],
      },
      {
        summary: "Controles",
        body: [
          "No computador, contra a CPU, A e D giram a nave, W acelera para a frente, S dá ré, e Espaço ou F atira. No modo local, o segundo jogador usa as setas e atira com Enter ou /. No online, cada um joga no próprio aparelho e pode usar WASD ou as setas. No celular ou tablet aparecem um direcional analógico para movimentar a nave e o botão FIRE.",
          "Os controles são simples de aprender, mas dominá-los de verdade leva algumas partidas — especialmente prever a trajetória dos ricochetes em alta velocidade.",
        ],
      },
      {
        summary: "Dicas e estratégias",
        body: [
          "A primeira dica de ouro: use as paredes a seu favor. Atirar diretamente no oponente é o movimento mais previsível — e o mais fácil de desviar. Aprenda a calcular ricochetes para que o tiro chegue pelas laterais ou pelas costas do inimigo.",
          "Fique em movimento constante: uma nave parada é alvo fácil. Prefira movimentos circulares perto das paredes, que criam ângulos naturais para rebotes. No multiplayer online, observe o estilo do adversário nas primeiras rodadas: alguns jogadores sempre fogem em linha reta, outros ficam rodando no centro. Adapte sua estratégia a cada perfil. E não desperdice tiros: cada nave tem um tiro por vez na tela, e enquanto ele ricocheteia você não pode disparar outro. O seu próprio tiro não acerta você, então pode usar as paredes sem medo.",
        ],
      },
      {
        summary: "Origem do gênero",
        body: [
          "O gênero de batalha de veículos com ricochete de tiros foi popularizado por Combat, lançado pela Atari em 1977 e um dos títulos de estreia do Atari 2600. Era um dos primeiros jogos com modo multijogador local, permitindo duas pessoas competirem lado a lado no mesmo sofá.",
          "A mecânica de ricochete transformou o simples ato de atirar num exercício de geometria mental: o jogador que consegue prever dois ou três reflexos consecutivos tem enorme vantagem. Esse conceito influenciou Wii Tanks, Tanks! e dezenas de minijogos modernos online. Ships mantém essa tradição viva no navegador, trazendo a intensidade do arcade clássico para a geração de jogos online grátis.",
        ],
      },
    ],
  },
  en: {
    title: "About Ships",
    intro:
      "Ships is a top-down arcade ship battle game where you pilot a vessel through tight labyrinths and try to destroy your opponent using shots that ricochet off the walls. Available as a free online game with solo and multiplayer modes — no download required, play directly in any browser on mobile or desktop.",
    details: [
      {
        summary: "How to play",
        body: [
          "Each match takes place in a closed arena filled with walls. Your ship drives like a tank: it rotates to aim, moves forward and reverses. The goal is to hit the enemy ship before they hit you; each hit is worth a point and the first to 10 wins. The twist that makes everything interesting is that shots don't disappear at the first wall — they bounce off at a reflection angle, like a billiard ball, up to twice.",
          "Solo mode pits you against the CPU on easy, medium or hard. On desktop there is also a local mode for two people on one keyboard, and online multiplayer lets you challenge someone in real time. Every match demands geometric thinking: don't just point at the enemy, calculate the rebounds to hit them from unexpected angles.",
        ],
      },
      {
        summary: "Controls",
        body: [
          "On desktop, against the CPU, A and D rotate the ship, W moves forward, S reverses, and Space or F fires. In local mode the second player uses the arrow keys and fires with Enter or /. Online, each player can use WASD or the arrows on their own device. On mobile or tablet you get an analogue stick to steer and a FIRE button.",
          "The controls are easy to pick up, but truly mastering them — especially predicting ricochet trajectories at high speed — takes a few matches to get comfortable with.",
        ],
      },
      {
        summary: "Tips and strategies",
        body: [
          "Golden tip number one: use the walls as your allies. Firing directly at the opponent is the most predictable move and the easiest to dodge. Learn to calculate ricochets so your shot arrives from the side or behind the enemy.",
          "Keep moving constantly — a stationary ship is an easy target. Circular movement close to the walls creates natural bounce angles. In online multiplayer, study your opponent's style in the first few seconds: some always flee in straight lines, others spin around the center. Adapt to each profile. And don't waste shots: each ship has one shot on screen at a time, and while it is bouncing around you cannot fire another. Your own shot never hits you, so use the walls freely.",
        ],
      },
      {
        summary: "Origin of the genre",
        body: [
          "The vehicle combat genre with ricocheting projectiles was popularized by Combat, released by Atari in 1977 as one of the launch titles for the Atari 2600. It was among the first games to feature a local multiplayer mode, letting two players compete side by side on the same couch.",
          "The ricochet mechanic turned the simple act of shooting into a mental geometry exercise: the player who can predict two or three consecutive bounces gains a massive advantage. This concept influenced Wii Tanks, the browser game Tanks!, and dozens of modern online mini-games. Ships keeps that tradition alive in the browser, bringing classic arcade intensity to today's free online gaming scene.",
        ],
      },
    ],
  },
};

export default async function ShipsPage({ params }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const jsonLd = buildJsonLd(locale);

  return (
    <>
      <JsonLd data={jsonLd} />
      <GameClient />
      <GameInfo slug="ships" content={content} locale={locale} />
      <AdBanner placement="game_footer" />
    </>
  );
}
