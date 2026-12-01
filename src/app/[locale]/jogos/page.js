import { setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { localeUrl, pageAlternates, siteName } from "@/lib/seo";
import { jsonLdHtml } from "@/lib/json-ld";

// Catálogo de jogos (/jogos), no HTML do servidor.
//
// Auditoria AdSense de 01/12/2026: /jogos respondia 404 e o site não tinha
// nenhuma página que apresentasse o catálogo em texto — a home é uma grade de
// cartões com uma linha cada. Aqui cada jogo ganha um resumo próprio (o que
// é, modos, para quem é), agrupado por estilo, com link para a página do
// jogo. Os fatos vêm das páginas de cada jogo e do código dele.
//
// O Kung Fu Castle aparece na lista como "em desenvolvimento": a página dele
// continua noindex (ver src/app/[locale]/jogos/kungfucastle/page.js), mas ele
// está no menu do topo e o catálogo precisa dizer o que o visitante vai achar.

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const isPt = locale === "pt";
  // Sem a marca: o titleTemplate do layout ("%s | Acerte a Mosca") já a
  // acrescenta no <title>. O og:title não passa pelo template e leva a marca.
  const title = isPt ? "Todos os jogos online grátis" : "All free online games";
  const ogTitle = `${title} | ${siteName(locale)}`;
  const description = isPt
    ? "Catálogo completo do Acerte a Mosca: jogos de reflexo, arcade, puzzle e clássicos com multiplayer online. O que é cada jogo, os modos e para quem ele é."
    : "The full Nailed The Fly catalogue: reflex, arcade, puzzle and classic games with online multiplayer. What each game is, its modes and who it is for.";
  return {
    title,
    description,
    robots: { index: true, follow: true },
    alternates: pageAlternates(locale, "/jogos"),
    openGraph: {
      type: "website",
      locale: isPt ? "pt_BR" : "en_US",
      url: localeUrl(locale, "/jogos"),
      siteName: siteName(locale),
      title: ogTitle,
      description,
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: siteName(locale) }],
    },
  };
}

const GROUPS = {
  pt: {
    title: "Todos os jogos",
    intro: [
      "O Acerte a Mosca reúne jogos curtos, que abrem direto no navegador do computador ou do celular, sem instalar nada. Alguns são releituras de clássicos dos fliperamas e dos consoles dos anos 70 e 80; outros são criações da casa. Abaixo está o catálogo inteiro, separado pelo tipo de desafio, com um resumo de cada jogo para você escolher por onde começar.",
      "Cada página de jogo traz o guia completo: como jogar, controles no teclado e no toque, dicas de estratégia, a origem do gênero e perguntas frequentes.",
    ],
    groups: [
      {
        h: "Reflexo",
        p: "Partidas de segundos, em que vence quem reage mais rápido. Bons para uma pausa curta.",
        games: [
          { slug: "acerteamosca", name: "Acerte a Mosca", d: "O jogo que deu nome ao site: uma mosca voa pela tela, cada vez mais rápido, e você tem 30 segundos para acertá-la com o chinelo o máximo de vezes. Acertos seguidos montam um combo que multiplica os pontos, e qualquer clique errado o zera." },
          { slug: "tiroaoalvo", name: "Tiro ao Alvo", d: "Dois canhões lançam pratos de argila, um de cada lado. Não há mira: você atira no lado certo quando o prato cruza a zona de tiro. A partida tem três rodadas de dez pratos; a sequência zera no erro, e os pontos deixam de subir no 4º acerto seguido." },
        ],
      },
      {
        h: "Arcade e ação",
        p: "Fases, chefes e recordes para bater. São os jogos para sessões mais longas.",
        games: [
          { slug: "3invader", name: "3INVADER", d: "Shoot 'em up vertical: você pilota o caça ARROW-7 contra a invasão 3I/ATLAS ao longo de 25 fases em 5 mundos, cada um fechado por um chefe. A dificuldade é escolhida no menu." },
          { slug: "brickbreaker", name: "Brick Breaker", d: "Quebra-blocos no estilo Arkanoid com 25 fases em 5 mundos e power-ups. O jogo guarda no navegador até onde você chegou e o seu recorde." },
          { slug: "deepattack", name: "Deep Attack", d: "Nave com rolagem vertical inspirada no River Raid: a nave fica presa no corredor; desvie dos asteroides e dos inimigos, derrube aliens e pegue as cápsulas de energia para ir o mais longe possível enquanto a velocidade aumenta." },
          { slug: "bubbleshooter", name: "Bubble Shooter", d: "Gire o canhão e junte três ou mais bolhas da mesma cor para estourá-las. As paredes servem de tabela para alcançar grupos escondidos, e a cada 5 tiros as bolhas descem uma fileira." },
          { slug: "jacare", name: "Jogo do Jacaré", d: "Travessia no estilo Frogger: o jacaré cruza cinco faixas de rua e depois o rio, pulando em troncos e tartarugas, até chegar às cinco casinhas do topo. Começa com três vidas e ganha uma extra a cada 1.000 pontos, até cinco." },
          { slug: "kungfucastle", name: "Kung Fu Castle", d: "Beat 'em up de rolagem lateral em desenvolvimento: suba cinco andares de um castelo na base do soco e do chute, derrotando capangas e um chefe em cada fase. Ainda recebe ajustes, e não pede cadastro para jogar.", dev: true },
        ],
      },
      {
        h: "Clássicos com multiplayer online",
        p: "Jogos para dois. Você pode treinar contra o computador e depois criar uma sala e chamar alguém pelo código.",
        games: [
          { slug: "pong", name: "Pong", d: "O tênis de mesa eletrônico que lançou a indústria dos videogames. Jogue contra a CPU em três dificuldades, com outra pessoa no mesmo teclado do computador ou online." },
          { slug: "ships", name: "Ships", d: "Duelo de naves numa arena cheia de paredes, em que os tiros ricocheteiam. Contra a CPU, a dois no mesmo teclado ou online; vence quem fizer 10 acertos primeiro." },
          { slug: "batalha-naval", name: "Batalha Naval", d: "Posicione sete navios e afunde a frota adversária. A CPU tem três níveis — do tiro ao acaso à caça sistemática — e o modo online coloca duas pessoas frente a frente." },
        ],
      },
      {
        h: "Raciocínio e palavras",
        p: "Menos reflexo e mais cabeça: memória, cálculo de movimentos e vocabulário.",
        games: [
          { slug: "wordle", name: "Wordle BR", d: "Descubra a palavra secreta de cinco letras em seis tentativas, com as pistas de cores. Cada partida sorteia uma palavra nova, então dá para jogar várias seguidas." },
          { slug: "memory", name: "Jogo da Memória", d: "Encontre os pares no modo clássico, no desafio de 60 segundos ou em turnos contra outra pessoa online. Três tamanhos de tabuleiro: 6, 8 ou 12 pares." },
          { slug: "2048", name: "2048", d: "Deslize os blocos no tabuleiro 4×4 e junte números iguais até chegar ao 2048. Há uma corrida online em que vence quem chegar primeiro." },
        ],
      },
    ],
    howTo: {
      h: "Como escolher por onde começar",
      p: [
        "Se você tem só um minuto, vá de Acerte a Mosca ou Tiro ao Alvo: uma partida inteira cabe numa pausa. Para quem gosta de progressão, 3INVADER e Brick Breaker têm 25 fases cada e guardam o avanço no navegador. Quem prefere pensar antes de agir costuma gostar do 2048 e do Wordle BR.",
        "Para jogar com alguém, Pong, Ships, Batalha Naval, Jogo da Memória e 2048 têm salas online: um jogador cria a sala, passa o código, e o outro entra pelo navegador, em qualquer aparelho. As dúvidas sobre cadastro, celular e salas estão reunidas nas Perguntas frequentes.",
      ],
    },
    dev: "em desenvolvimento",
    play: "Ver guia e jogar",
    faqLink: "Perguntas frequentes",
  },
  en: {
    title: "All games",
    intro: [
      "Nailed The Fly brings together short games that open straight in your desktop or mobile browser, with nothing to install. Some are takes on classics from 70s and 80s arcades and consoles; others are home-grown. Below is the whole catalogue, grouped by the kind of challenge, with a summary of each game so you can pick where to start.",
      "Every game page has the full guide: how to play, keyboard and touch controls, strategy tips, the origin of the genre and frequently asked questions.",
    ],
    groups: [
      {
        h: "Reflex",
        p: "Matches that last seconds, won by whoever reacts fastest. Good for a short break.",
        games: [
          { slug: "acerteamosca", name: "Nailed the Fly", d: "The game the site is named after: a fly buzzes around the screen, faster and faster, and you have 30 seconds to swat it with a flip-flop as many times as you can. Consecutive hits build a combo that multiplies your points, and any missed click resets it." },
          { slug: "tiroaoalvo", name: "Target Shooting", d: "Two launchers fire clay discs, one on each side. There is no aiming: you shoot on the right side when the disc crosses the firing zone. A match has three rounds of ten discs; a miss resets the streak, and the points stop rising on the 4th hit in a row." },
        ],
      },
      {
        h: "Arcade and action",
        p: "Stages, bosses and records to beat. These are the games for longer sessions.",
        games: [
          { slug: "3invader", name: "3INVADER", d: "Vertical shoot 'em up: you fly the ARROW-7 fighter against the 3I/ATLAS invasion across 25 stages in 5 worlds, each closed by a boss. Difficulty is picked in the menu." },
          { slug: "brickbreaker", name: "Brick Breaker", d: "Arkanoid-style brick breaker with 25 stages in 5 worlds and power-ups. The game stores how far you got and your best score in the browser." },
          { slug: "deepattack", name: "Deep Attack", d: "Vertical-scrolling ship game inspired by River Raid: the ship is held inside the corridor; dodge asteroids and enemies, shoot down aliens and grab energy capsules to get as far as you can while the speed ramps up." },
          { slug: "bubbleshooter", name: "Bubble Shooter", d: "Rotate the cannon and match three or more bubbles of the same colour to pop them. The walls work as cushions to reach hidden groups, and every 5 shots the bubbles drop a row." },
          { slug: "jacare", name: "Alligator Game", d: "Frogger-style crossing: the alligator crosses five road lanes and then the river, hopping on logs and turtles, until it reaches the five homes at the top. You start with three lives and earn an extra one every 1,000 points, up to five." },
          { slug: "kungfucastle", name: "Kung Fu Castle", d: "Side-scrolling beat 'em up in development: climb five floors of a castle with punches and kicks, defeating henchmen and a boss on each stage. It is still being tuned, and it does not ask you to register.", dev: true },
        ],
      },
      {
        h: "Classics with online multiplayer",
        p: "Games for two. Practise against the computer, then create a room and invite someone with the code.",
        games: [
          { slug: "pong", name: "Pong", d: "The electronic table tennis that launched the video game industry. Play against the CPU on three difficulties, with someone on the same computer keyboard, or online." },
          { slug: "ships", name: "Ships", d: "Ship duel in an arena full of walls where shots ricochet. Against the CPU, two on one keyboard or online; the first to 10 hits wins." },
          { slug: "batalha-naval", name: "Battleship", d: "Place seven ships and sink the enemy fleet. The CPU has three levels — from random shots to a systematic hunt — and online mode puts two people head to head." },
        ],
      },
      {
        h: "Puzzles and words",
        p: "Less reflex, more thinking: memory, planning moves and vocabulary.",
        games: [
          { slug: "wordle", name: "Wordle", d: "Find the secret five-letter word in six guesses using colour clues. Every match draws a new word, so you can play several in a row." },
          { slug: "memory", name: "Memory Game", d: "Find the pairs in classic mode, in the 60-second challenge or taking turns against someone online. Three board sizes: 6, 8 or 12 pairs." },
          { slug: "2048", name: "2048", d: "Slide tiles on the 4×4 board and merge equal numbers until you reach 2048. There is an online race where the first to get there wins." },
        ],
      },
    ],
    howTo: {
      h: "How to pick where to start",
      p: [
        "If you only have a minute, go for Nailed the Fly or Target Shooting: a whole match fits in a break. If you like progression, 3INVADER and Brick Breaker have 25 stages each and save your progress in the browser. People who prefer to think before acting tend to enjoy 2048 and Wordle.",
        "To play with someone, Pong, Ships, Battleship, Memory Game and 2048 have online rooms: one player creates the room, shares the code, and the other joins from the browser on any device. Questions about registration, phones and rooms are collected in the FAQ.",
      ],
    },
    dev: "in development",
    play: "Read the guide and play",
    faqLink: "FAQ",
  },
};

function buildJsonLd(locale, c) {
  const url = localeUrl(locale, "/jogos");
  const items = c.groups.flatMap((g) => g.games);
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: c.title,
    url,
    inLanguage: locale === "en" ? "en" : "pt-BR",
    isPartOf: { "@type": "WebSite", name: siteName(locale), url: localeUrl(locale, "/") },
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: items.length,
      itemListElement: items.map((g, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: g.name,
        url: localeUrl(locale, `/jogos/${g.slug}`),
      })),
    },
  };
}

export default async function GamesPage({ params }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const c = locale === "en" ? GROUPS.en : GROUPS.pt;

  return (
    <article style={pageStyle}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdHtml(buildJsonLd(locale, c)) }}
      />
      <h1 style={titleStyle}>{c.title}</h1>
      {c.intro.map((p, i) => (
        <p key={i} style={pStyle}>{p}</p>
      ))}
      {c.groups.map((g) => (
        <section key={g.h} style={sectionStyle}>
          <h2 style={h2Style}>{g.h}</h2>
          <p style={pStyle}>{g.p}</p>
          {g.games.map((game) => (
            <div key={game.slug} style={cardStyle}>
              <h3 style={h3Style}>
                <Link href={`/jogos/${game.slug}`} style={linkStyle}>{game.name}</Link>
                {game.dev && <span style={badgeStyle}>{c.dev}</span>}
              </h3>
              <p style={cardPStyle}>{game.d}</p>
              <Link href={`/jogos/${game.slug}`} style={ctaStyle}>{c.play} →</Link>
            </div>
          ))}
        </section>
      ))}
      <section style={sectionStyle}>
        <h2 style={h2Style}>{c.howTo.h}</h2>
        {c.howTo.p.map((p, i) => (
          <p key={i} style={pStyle}>{p}</p>
        ))}
        <p style={pStyle}>
          <Link href="/faq" style={ctaStyle}>{c.faqLink} →</Link>
        </p>
      </section>
    </article>
  );
}

const pageStyle = {
  maxWidth: 800,
  margin: "0 auto",
  padding: "40px 20px 20px",
  color: "#ccd6f6",
  fontFamily: "'Fira Code', monospace",
  lineHeight: 1.7,
};

const titleStyle = {
  fontFamily: "'Press Start 2P', monospace",
  fontSize: 18,
  color: "#00f0ff",
  textShadow: "0 0 10px rgba(0,240,255,0.4)",
  marginBottom: 16,
  letterSpacing: 1,
};

const sectionStyle = { marginBottom: 28 };

const h2Style = {
  fontFamily: "'Press Start 2P', monospace",
  fontSize: 12,
  color: "#00f0ff",
  marginTop: 28,
  marginBottom: 10,
  letterSpacing: 0.5,
};

const h3Style = {
  fontFamily: "'Press Start 2P', monospace",
  fontSize: 10,
  fontWeight: "normal",
  margin: "0 0 8px",
  lineHeight: 1.6,
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  gap: 8,
};

const pStyle = { fontSize: 13, color: "#ccd6f6", marginBottom: 12 };

const cardStyle = {
  background: "rgba(0,240,255,0.04)",
  borderLeft: "2px solid rgba(0,240,255,0.4)",
  borderRadius: 4,
  padding: "12px 16px",
  marginBottom: 12,
};

const cardPStyle = { fontSize: 12, color: "#a8b2d1", margin: "0 0 8px" };

const linkStyle = { color: "#ffffff", textDecoration: "none" };

const ctaStyle = { fontSize: 11, color: "#00f0ff", textDecoration: "none" };

const badgeStyle = {
  fontFamily: "'Fira Code', monospace",
  fontSize: 9,
  color: "#ffb000",
  border: "1px solid rgba(255,176,0,0.5)",
  borderRadius: 4,
  padding: "1px 6px",
  textTransform: "uppercase",
  letterSpacing: 1,
};
