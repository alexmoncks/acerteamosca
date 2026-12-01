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
      ? "Pong Online — Jogue Grátis Multiplayer | Acerte a Mosca"
      : "Pong Online — Play Free Multiplayer | Nailed The Fly",
    description: isPt
      ? "Jogue Pong online grátis! Clássico arcade de tênis com modo solo contra a CPU e multiplayer online via WebSocket. Sem download, funciona no celular e computador."
      : "Play Pong online for free! Classic arcade tennis with solo vs CPU and online multiplayer via WebSocket. No download needed, works on mobile and desktop.",
    keywords: isPt
      ? ["pong online", "pong grátis", "pong multiplayer", "jogo pong", "jogo arcade retro", "pong no navegador"]
      : ["pong online", "pong free", "pong multiplayer", "arcade game", "retro game browser", "classic pong"],
    alternates: pageAlternates(locale, "/jogos/pong"),
    openGraph: {
      type: "website",
      siteName: siteName(locale),
      locale: isPt ? "pt_BR" : "en_US",
      title: isPt ? "Pong Online - Jogue Grátis Multiplayer" : "Pong Online - Play Free Multiplayer",
      description: isPt
        ? "Clássico arcade de tênis! Solo contra CPU ou multiplayer online. Grátis no navegador."
        : "Classic arcade tennis! Solo vs CPU or online multiplayer. Free in your browser.",
      url: isPt
        ? "https://acerteamosca.com.br/jogos/pong"
        : "https://nailedthefly.com/jogos/pong",
    },
  };
}

function buildJsonLd(locale) {
  const isPt = locale === "pt";
  return {
    "@context": "https://schema.org",
    "@type": "VideoGame",
    name: "Pong",
    description: isPt
      ? "Jogue Pong online grátis! Clássico arcade de tênis com modo solo contra CPU e multiplayer online."
      : "Play Pong online for free! Classic arcade tennis with solo vs CPU and online multiplayer.",
    url: isPt
      ? "https://acerteamosca.com.br/jogos/pong"
      : "https://nailedthefly.com/jogos/pong",
    genre: ["Arcade", "Sports"],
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
    title: "Sobre o Pong",
    intro:
      "O Pong é o clássico arcade de tênis que originou a indústria comercial dos videogames. Aqui você joga online e grátis, no navegador, sem precisar baixar nada. Escolha entre encarar a CPU no modo solo ou desafiar outro jogador real em tempo real via multiplayer online.",
    details: [
      {
        summary: "Como jogar",
        body: [
          "O objetivo é simples: não deixe a bola passar pela sua raquete. Cada vez que o adversário perde a bola, você marca um ponto, e vence quem chegar a 10 pontos primeiro. No modo solo você enfrenta a CPU, escolhendo antes entre fácil, médio e difícil: no difícil, ela se mexe mais rápido, reage de mais longe e erra menos.",
          "As raquetes ficam na horizontal, uma embaixo e outra em cima da tela, e andam para os lados para interceptar a bola. A bola começa devagar e acelera a cada rebatida, tornando o jogo cada vez mais frenético. No multiplayer online, você cria uma sala ou entra na de outra pessoa com o código e joga em tempo real.",
        ],
      },
      {
        summary: "Controles",
        body: [
          "No computador, contra a CPU, use A e D para mover a raquete para os lados e S para sacar. No modo local, para dois no mesmo teclado, o segundo jogador usa ← e → e saca com ↑. No online, cada um joga no próprio aparelho com ← e → e saca com ↑. No celular ou tablet aparecem três botões na tela: ◀ e ▶ movem a raquete e ▲ saca.",
          "O jogo responde rápido, então treine a antecipação: o segredo não é reagir quando a bola já chegou perto, mas sim se posicionar antes.",
        ],
      },
      {
        summary: "Dicas e estratégias",
        body: [
          "Antecipar a trajetória da bola é mais importante do que ter reflexo rápido — observe a direção logo depois de cada rebatida para já ir se posicionando. O ponto da raquete em que a bola bate define o ângulo: no centro ela volta reta, nas pontas sai inclinada para o lado. Rebater com a ponta confunde o oponente e cria aberturas difíceis de cobrir. Como a bola acelera a cada rebatida, ralis longos ficam perigosos para os dois lados. Mantenha a raquete centralizada quando a bola estiver no lado do adversário; assim você cobre mais área.",
        ],
      },
      {
        summary: "Origem do jogo",
        body: [
          "O Pong foi criado em 1972 pela Atari e desenvolvido por Allan Alcorn como exercício de treinamento — mas o resultado foi tão bom que virou produto. Lançado como máquina de fliperama, foi o primeiro arcade a ter sucesso comercial de verdade: as máquinas quebravam porque os clientes enchiam a caixinha de moedas além da capacidade.",
          "Em 1975 chegou ao console caseiro, inaugurando a era dos videogames domésticos. Cinquenta anos depois, o Pong continua sendo o ícone máximo do arcade: mecânica pura, sem enrolação. Hoje você joga a versão online grátis direto no navegador, no computador ou no celular, sem precisar de uma moeda sequer.",
        ],
      },
    ],
  },
  en: {
    title: "About Pong",
    intro:
      "Pong is the classic arcade tennis game that kicked off the commercial video game industry. Play it online and free, right in your browser — no download required. Choose between solo mode against the CPU or challenge a real player in real-time online multiplayer.",
    details: [
      {
        summary: "How to play",
        body: [
          "The goal is straightforward: don't let the ball slip past your paddle. Every time your opponent misses the ball, you score a point, and the first to 10 points wins. In solo mode you face the CPU, choosing easy, medium or hard first: on hard it moves faster, reacts from further away and misses less.",
          "The paddles are horizontal, one at the bottom and one at the top of the screen, and slide sideways to intercept the ball. The ball starts slow and speeds up with each hit, making the game increasingly frantic. In online multiplayer you create a room or join someone else's with the code and play in real time.",
        ],
      },
      {
        summary: "Controls",
        body: [
          "On desktop, against the CPU, use A and D to slide your paddle sideways and S to serve. In local mode, for two on one keyboard, the second player uses ← and → and serves with ↑. Online, each player uses ← and → on their own device and serves with ↑. On mobile or tablet three on-screen buttons appear: ◀ and ▶ move the paddle and ▲ serves.",
          "The game responds quickly, so practice anticipation: the secret is not to react when the ball is already close, but to position yourself before it arrives.",
        ],
      },
      {
        summary: "Tips and strategies",
        body: [
          "Anticipating the ball's trajectory matters more than raw reflexes — watch the direction right after each hit and start moving before the ball is halfway across. Where the ball hits your paddle sets the angle: the centre sends it back straight, the ends send it off sideways. Hitting with the end of the paddle confuses opponents and creates hard-to-cover openings. Since the ball speeds up with every hit, long rallies get dangerous for both sides. Keep your paddle centered when the ball is on your opponent's side so you cover the most ground.",
        ],
      },
      {
        summary: "Origin of the game",
        body: [
          "Pong was created in 1972 by Atari and developed by Allan Alcorn as a training exercise — but the result was so good it became a real product. Released as an arcade cabinet, it was the first arcade machine to achieve genuine commercial success: some units broke down because customers stuffed them with more coins than the coin box could hold.",
          "In 1975 it came home as a dedicated console, kicking off the era of home video gaming. Fifty years later Pong remains the ultimate arcade icon — pure mechanics, zero fluff. Today you can play the free online version right in your browser, on desktop or mobile, without needing a single coin.",
        ],
      },
    ],
  },
};

export default async function PongPage({ params }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const jsonLd = buildJsonLd(locale);

  return (
    <>
      <JsonLd data={jsonLd} />
      <GameClient />
      <GameInfo slug="pong" content={content} locale={locale} />
      <AdBanner placement="game_footer" />
    </>
  );
}
