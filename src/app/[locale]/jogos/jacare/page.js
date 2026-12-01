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
      ? "Jogo do Jacaré Online — Frogger Grátis | Acerte a Mosca"
      : "Jacare Online — Frogger-Style Game Free | Nailed The Fly",
    description: isPt
      ? "Jogue o Jogo do Jacaré online grátis! Estilo Frogger com tema brasileiro. Atravesse a rua desviando de carros, pule de tronco em tronco no rio e chegue às casinhas. Sem download."
      : "Play Jacare online for free! Brazilian-themed Frogger-style game. Cross the road dodging cars, hop on logs across the river, and reach the homes. No download needed.",
    keywords: isPt
      ? ["jogo do jacaré", "frogger online", "frogger grátis", "jacaré jogo", "frogger navegador", "jogo de atravessar rua", "jogo retro online"]
      : ["jacare game", "frogger online", "frogger free", "frogger browser", "crossy road style", "dodge cars game", "retro arcade online"],
    alternates: pageAlternates(locale, "/jogos/jacare"),
    openGraph: {
      type: "website",
      siteName: siteName(locale),
      locale: isPt ? "pt_BR" : "en_US",
      title: isPt ? "Jogo do Jacaré - Frogger Online Grátis" : "Jacare - Frogger-Style Game Free Online",
      description: isPt
        ? "Atravesse a rua e o rio com o jacaré! Desvie de carros, pule em troncos. Grátis no navegador."
        : "Cross the road and river with the croc! Dodge cars, hop on logs. Free in your browser.",
      url: isPt
        ? "https://acerteamosca.com.br/jogos/jacare"
        : "https://nailedthefly.com/jogos/jacare",
    },
  };
}

function buildJsonLd(locale) {
  const isPt = locale === "pt";
  return {
    "@context": "https://schema.org",
    "@type": "VideoGame",
    name: isPt ? "Jogo do Jacaré" : "Jacare",
    description: isPt
      ? "Jogue o Jogo do Jacaré online grátis! Estilo Frogger com tema brasileiro. Atravesse a rua desviando de carros e o rio pulando em troncos."
      : "Play Jacare online for free! Brazilian-themed Frogger-style. Cross the road dodging cars and the river hopping on logs.",
    url: isPt
      ? "https://acerteamosca.com.br/jogos/jacare"
      : "https://nailedthefly.com/jogos/jacare",
    genre: ["Arcade", "Action"],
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
    title: "Sobre o Jogo do Jacaré",
    intro:
      "O Jogo do Jacaré é um clássico estilo Frogger com tempero brasileiro. Você controla um jacaré que precisa atravessar primeiro uma movimentada avenida desviando de carros, depois cruzar o rio pulando de tronco em tronco até chegar às casinhas no topo. Jogue grátis online no navegador, sem precisar baixar nada.",
    details: [
      {
        summary: "Como jogar",
        body: [
          "O jacaré começa na parte de baixo da tela. O percurso tem duas partes: primeiro você cruza cinco faixas de rua — carro, caminhão, moto, outro carro e ônibus — com veículos em velocidades e sentidos diferentes. Depois enfrenta o rio, onde precisa pular em troncos e tartarugas em movimento para não cair na água. O objetivo é chegar a uma das cinco casinhas no topo da tela, e cada vida tem 30 segundos para isso (25 a partir da fase 4).",
          "Quando as cinco casinhas estão ocupadas, a fase avança e a velocidade dos obstáculos aumenta. Ser atropelado, cair na água, entrar numa casinha já ocupada ou deixar o tempo acabar custa uma vida. Você começa com três e ganha uma vida extra a cada 1.000 pontos, até o máximo de cinco. Atenção: uma das fileiras de tartarugas afunda de tempos em tempos — elas piscam antes — e, a partir da fase 2, a ponta de alguns troncos leva um jacaré inimigo.",
        ],
      },
      {
        summary: "Controles",
        body: [
          "No computador, use as setas ou W, A, S e D para mover o jacaré uma casa por vez em cada direção; cada toque na tecla é um salto, e P pausa o jogo. No celular ou tablet, use o direcional virtual que aparece na tela.",
          "Movimentos precisos e no timing certo são mais importantes do que velocidade bruta. O jacaré não anda — ele salta de posição em posição, então planeje cada salto com cuidado.",
        ],
      },
      {
        summary: "Dicas e estratégias",
        body: [
          "Nunca espere no último segundo antes de pular: carros e troncos não param por você. Observe o padrão de velocidade de cada faixa antes de se mover — na rua, espere uma janela segura entre os carros; no rio, calcule onde o tronco vai estar quando você pousar nele, não onde está agora.",
          "Priorize ocupar a casinha mais próxima disponível em vez de mirar sempre no centro. Na fase avançada, as tartarugas afundam com mais frequência — identifique os grupos mais estáveis. Fique no lado mais vantajoso da tela para ter mais opções de movimento e nunca se pressione a saltar sem visibilidade clara do próximo apoio.",
        ],
      },
      {
        summary: "Origem do jogo",
        body: [
          "O Jogo do Jacaré é inspirado no Frogger, criado pela Konami em 1981 sob a liderança de Akira Hashimoto. Frogger foi um dos primeiros jogos arcade a introduzir a mecânica de 'atravessar lanes' com obstáculos em velocidades distintas — um conceito tão simples quanto genial que deu origem a um gênero inteiro.",
          "Frogger inspirou incontáveis derivados ao longo das décadas, incluindo o sucesso de celular Crossy Road (2014). A versão do Jacaré traz essa mecânica clássica com identidade brasileira, oferecendo o mesmo desafio de reflexo e planejamento que você pode jogar online grátis no navegador hoje.",
        ],
      },
    ],
  },
  en: {
    title: "About Jacare",
    intro:
      "Jacare is a Frogger-style arcade classic with a Brazilian twist. You guide a crocodile across a busy road full of cars, then navigate a river by hopping on floating logs and turtles to reach the homes at the top. Play free online in your browser — no download, no install, just pure arcade fun.",
    details: [
      {
        summary: "How to play",
        body: [
          "The crocodile starts at the bottom of the screen. The journey has two parts: first, cross five road lanes — car, truck, motorbike, another car and bus — with traffic at different speeds and in both directions. Then tackle the river, where you must hop on moving logs and turtles without falling into the water. The goal is to reach one of the five homes at the top of the screen, and each life has 30 seconds to do it (25 from stage 4).",
          "Once all five homes are filled, the stage advances and obstacles move faster. Getting hit, falling into the water, jumping into a home that is already taken or running out of time costs a life. You start with three and earn an extra life every 1,000 points, up to a maximum of five. Watch out: one row of turtles dives from time to time — they blink first — and from stage 2 the end of some logs carries an enemy alligator.",
        ],
      },
      {
        summary: "Controls",
        body: [
          "On desktop, use the arrow keys or W, A, S and D to move the croc one cell at a time in each direction; each keypress is one jump, and P pauses the game. On mobile or tablet, use the virtual joystick shown on screen.",
          "Precise movement and good timing matter far more than raw speed. The croc doesn't walk — it jumps from position to position, so plan each leap carefully before committing.",
        ],
      },
      {
        summary: "Tips and strategies",
        body: [
          "Never wait until the last second before jumping: cars and logs don't stop for you. Study the speed pattern of each lane before moving — on the road, wait for a safe gap between cars; on the river, calculate where the log will be when you land on it, not where it is right now.",
          "Aim for the nearest available home slot rather than always targeting the center. In later levels, turtles submerge more frequently — identify the most stable groups. Position yourself on the most advantageous side of the screen to keep your movement options open, and never jump without a clear view of your next landing spot.",
        ],
      },
      {
        summary: "Origin of the game",
        body: [
          "Jacare is inspired by Frogger, created by Konami in 1981 under the direction of Akira Hashimoto. Frogger was one of the first arcade games to introduce the lane-crossing mechanic with obstacles moving at different speeds — a concept as simple as it is brilliant, spawning an entire genre.",
          "Frogger inspired countless successors over the decades, including the mobile hit Crossy Road (2014). The Jacare version brings this timeless mechanic with a Brazilian identity, delivering the same classic challenge of reflex and planning you can enjoy free online in your browser today.",
        ],
      },
    ],
  },
};

export default async function JacarePage({ params }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const jsonLd = buildJsonLd(locale);

  return (
    <>
      <JsonLd data={jsonLd} />
      <GameClient />
      <GameInfo slug="jacare" content={content} locale={locale} />
      <AdBanner placement="game_footer" />
    </>
  );
}
