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
      ? "3INVADER — Jogo de Nave Shoot 'em Up Online Grátis | Acerte a Mosca"
      : "3INVADER — Free Vertical Shoot 'em Up Online | Nailed The Fly",
    description: isPt
      ? "Pilote o ARROW-7 e enfrente a invasão alienígena 3I/ATLAS! Shoot em up vertical com 25 fases, 5 mundos épicos e 5 bosses colossais. Jogue grátis no navegador, sem download. Controles touch para celular."
      : "Pilot the ARROW-7 and face the 3I/ATLAS alien invasion! Vertical shoot 'em up with 25 levels, 5 epic worlds and 5 colossal bosses. Play free in your browser, no download. Touch controls for mobile.",
    keywords: isPt
      ? [
          "jogo de nave online grátis",
          "shoot em up brasileiro",
          "shmup vertical grátis",
          "jogo espacial no navegador",
          "arcade shooter online",
          "3invader",
          "jogo de tiro espacial",
          "nave espacial jogo online",
          "jogo estilo Galaga",
          "vertical shooter grátis",
          "jogo de nave para celular",
          "jogo arcade grátis sem download",
        ]
      : [
          "3invader",
          "vertical shoot em up free",
          "space shooter browser game",
          "shmup online free",
          "arcade space game",
          "alien invasion game",
          "shoot em up no download",
          "free online shooter",
        ],
    alternates: pageAlternates(locale, "/jogos/3invader"),
    openGraph: {
      type: "website",
      siteName: siteName(locale),
      locale: isPt ? "pt_BR" : "en_US",
      title: isPt
        ? "3INVADER - Jogo de Nave Shoot 'em Up Online Grátis"
        : "3INVADER - Free Vertical Shoot 'em Up Online",
      description: isPt
        ? "Pilote o ARROW-7 contra a invasão alienígena 3I/ATLAS! 25 fases, 5 mundos, 5 bosses épicos. Jogue grátis no navegador!"
        : "Pilot the ARROW-7 against the 3I/ATLAS alien invasion! 25 levels, 5 worlds, 5 epic bosses. Play free in your browser!",
      url: isPt
        ? "https://acerteamosca.com.br/jogos/3invader"
        : "https://nailedthefly.com/jogos/3invader",
      type: "website",
      images: [
        {
          url: "/jogos/3invader/opengraph-image",
          width: 1200,
          height: 630,
          alt: isPt ? "3INVADER - Jogo Shoot em Up Espacial" : "3INVADER - Space Shoot 'em Up Game",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: isPt
        ? "3INVADER - Jogo de Nave Shoot 'em Up Online Grátis"
        : "3INVADER - Free Vertical Shoot 'em Up Online",
      description: isPt
        ? "Pilote o ARROW-7 contra a invasão alienígena 3I/ATLAS! 25 fases, 5 mundos, 5 bosses épicos."
        : "Pilot the ARROW-7 against the 3I/ATLAS alien invasion! 25 levels, 5 worlds, 5 epic bosses.",
    },
  };
}

function buildJsonLd(locale) {
  const isPt = locale === "pt";
  return {
    "@context": "https://schema.org",
    "@type": "VideoGame",
    name: "3INVADER",
    description: isPt
      ? "Pilote o caça estelar ARROW-7 e enfrente a invasão alienígena 3I/ATLAS! Shoot em up vertical com 25 fases em 5 mundos épicos — da órbita terrestre até Júpiter — com 5 bosses colossais. Jogue grátis no navegador, sem download."
      : "Pilot the ARROW-7 starfighter and face the 3I/ATLAS alien invasion! Vertical shoot 'em up with 25 levels across 5 epic worlds — from Earth orbit to Jupiter — with 5 colossal bosses. Play free in your browser, no download.",
    url: isPt
      ? "https://acerteamosca.com.br/jogos/3invader"
      : "https://nailedthefly.com/jogos/3invader",
    image: "https://acerteamosca.com.br/jogos/3invader/opengraph-image",
    screenshot: "https://acerteamosca.com.br/images/3invader/intro-4.jpg",
    genre: ["Arcade", "Shoot 'em up", "Action"],
    gamePlatform: ["Web Browser", "Mobile Browser"],
    operatingSystem: "Any",
    applicationCategory: "Game",
    inLanguage: isPt ? "pt-BR" : "en",
    numberOfPlayers: "1",
    datePublished: "2026-03-15",
    gameItem: {
      "@type": "Thing",
      name: "ARROW-7",
      description: isPt
        ? "Caça estelar experimental da classe Aleste, único que conseguiu decolar."
        : "Experimental Aleste-class starfighter, the only one that made it off the ground.",
    },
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
    title: "Sobre o 3INVADER",
    intro:
      "3INVADER é um shoot 'em up vertical cheio de adrenalina onde você pilota o caça estelar ARROW-7 contra a invasão alienígena 3I/ATLAS. São 25 fases distribuídas em 5 mundos épicos — da órbita terrestre até as profundezas do sistema solar — com 5 bosses colossais no caminho. Jogue online e grátis, direto no navegador, sem precisar baixar nada.",
    details: [
      {
        summary: "Como jogar",
        body: [
          "Sua nave ARROW-7 se move livremente pela tela, nas quatro direções, enquanto hordas de inimigos alienígenas descem em formação. Atire para cima, destrua tudo que aparecer e desvie dos tiros e meteoros que vêm em sua direção. Colete power-ups para fortalecer sua nave. A quinta fase de cada mundo é a de um chefe colossal.",
          "O jogo tem 25 fases divididas em 5 mundos temáticos, cada um com cenários, inimigos e chefes únicos; vencer o chefe de um mundo leva a partida ao mundo seguinte. Você começa com 3 vidas, 5 bombas e 3 continues — ao continuar, volta na fase em que parou e mantém os pontos. Se os continues acabam, a partida encerra. A dificuldade é escolhida no menu entre Novato, Médio, Experiente e “Tá Maluco?”, e muda a resistência dos inimigos e dos chefes, a frequência dos tiros inimigos e a chance de cair power-up.",
        ],
      },
      {
        summary: "Controles",
        body: [
          "No computador, use as setas ou W, A, S e D para mover a nave nas quatro direções, Espaço ou N para atirar e M para soltar uma bomba. No celular, arraste o dedo na tela para mover a nave — enquanto o dedo está na tela, ela atira sozinha — e use o botão de bomba.",
          "Atire continuamente e concentre-se em desviar — ficar parado é a forma mais rápida de morrer.",
        ],
      },
      {
        summary: "Dicas e estratégias",
        body: [
          "Nos primeiros segundos de cada chefe, concentre-se em desviar para ler o padrão de ataque antes de partir para o dano. Use a tela inteira: a nave sobe e desce, e às vezes o lugar mais seguro não é o rodapé. Priorize os inimigos que disparam antes dos que só avançam — projéteis cruzados são mais perigosos que inimigos kamikaze. Guarde as bombas para as lutas com chefes e para os apertos: cada uma apaga todos os tiros inimigos da tela, causa dano em todos os inimigos e deixa a nave invulnerável por um instante.",
        ],
      },
      {
        summary: "Origem do gênero",
        body: [
          "Space Invaders, criado por Tomohiro Nishikado para a Taito em 1978, praticamente inventou o gênero shoot 'em up e virou um fenômeno cultural no Japão e no mundo: as casas de fliperama se encheram de máquinas dedicadas a ele, e até hoje circula a lenda de que o jogo teria causado falta de moedas de 100 ienes no país.",
          "Em 1981 o Galaga da Namco refinou a fórmula com formações de inimigos mais complexas e a mecânica de bosses — referência direta que 3INVADER homenageia. 3INVADER expande essa herança com mundos temáticos, narrativa de invasão alienígena e bosses com múltiplas fases de ataque, trazendo o clássico shoot em up arcade para o navegador online grátis.",
        ],
      },
    ],
  },
  en: {
    title: "About 3INVADER",
    intro:
      "3INVADER is an adrenaline-fueled vertical shoot 'em up where you pilot the ARROW-7 starfighter against the 3I/ATLAS alien invasion. Twenty-five levels spread across 5 epic worlds — from Earth orbit to the depths of the solar system — with 5 colossal bosses standing in your way. Play online and free, straight in your browser, no download required.",
    details: [
      {
        summary: "How to play",
        body: [
          "Your ARROW-7 moves freely around the screen in all four directions while waves of alien enemies descend in formation. Shoot upward, destroy everything in your path, and dodge the incoming fire and meteors. Collect power-ups to strengthen your ship. The fifth stage of each world belongs to a colossal boss.",
          "The game features 25 levels divided into 5 themed worlds, each with unique scenery, enemies, and bosses; beating a world's boss moves the run on to the next world. You start with 3 lives, 5 bombs and 3 continues — continuing puts you back on the stage where you fell and keeps your score. When the continues run out, the run is over. Difficulty is picked in the menu from Rookie, Normal, Veteran and “Are You Crazy?”, and it changes how tough enemies and bosses are, how often enemies shoot and how often power-ups drop.",
        ],
      },
      {
        summary: "Controls",
        body: [
          "On desktop, use the arrow keys or W, A, S and D to move the ship in four directions, Space or N to fire and M to drop a bomb. On mobile, drag your finger on the screen to move the ship — while your finger is down it fires on its own — and use the bomb button.",
          "Keep shooting continuously and focus on dodging — staying still is the fastest way to get destroyed.",
        ],
      },
      {
        summary: "Tips and strategies",
        body: [
          "In the first seconds of each boss fight, focus on dodging to read the attack pattern before going for damage. Use the whole screen: the ship moves up and down too, and sometimes the safest spot is not the bottom edge. Prioritize enemies that shoot over enemies that only charge — crossed projectile patterns are more dangerous than kamikazes. Save bombs for boss fights and tight spots: each one wipes every enemy shot off the screen, damages every enemy and makes your ship invulnerable for a moment.",
        ],
      },
      {
        summary: "Origin of the genre",
        body: [
          "Space Invaders, created by Tomohiro Nishikado for Taito in 1978, practically invented the shoot 'em up genre and became a cultural phenomenon in Japan and worldwide: arcades filled up with machines dedicated to it, and the legend that it caused a shortage of 100-yen coins in Japan still circulates today.",
          "In 1981 Namco's Galaga refined the formula with more complex enemy formations and boss mechanics — a direct reference that 3INVADER pays homage to. 3INVADER expands that legacy with themed worlds, an alien invasion narrative, and multi-phase boss attacks, bringing the classic arcade shoot 'em up to your free online browser.",
        ],
      },
    ],
  },
};

export default async function ThreeInvaderPage({ params }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const jsonLd = buildJsonLd(locale);

  return (
    <>
      <JsonLd data={jsonLd} />
      <GameClient />
      <GameInfo slug="3invader" content={content} locale={locale} />
      <AdBanner placement="game_footer" />
    </>
  );
}
