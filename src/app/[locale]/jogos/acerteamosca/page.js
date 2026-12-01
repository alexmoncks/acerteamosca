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
      ? "Acerte a Mosca — Jogue Grátis Online | Acerte a Mosca"
      : "Nailed The Fly — Play Free Online | Nailed The Fly",
    description: isPt
      ? "Acerte a mosca com o chinelo o máximo de vezes em 30 segundos! Jogo de reflexo online grátis, direto no navegador: a mosca acelera e o combo multiplica os pontos — sem download."
      : "Swat the fly with a flip-flop as many times as you can in 30 seconds! Free online reflex game, straight in your browser: the fly speeds up and your combo multiplies the points — no download needed.",
    keywords: isPt
      ? ["acerte a mosca", "matar mosca", "jogo de reflexo", "whack a mole", "jogo grátis online", "acerte a mosca no navegador"]
      : ["nailed the fly", "swat the fly", "reflex game", "whack a mole", "free online game", "browser arcade"],
    alternates: pageAlternates(locale, "/jogos/acerteamosca"),
    openGraph: {
      type: "website",
      siteName: siteName(locale),
      locale: isPt ? "pt_BR" : "en_US",
      title: isPt ? "Acerte a Mosca - Jogue Grátis Online" : "Nailed The Fly - Play Free Online",
      description: isPt
        ? "Acerte a mosca com o chinelo em 30 segundos! Jogo de reflexo grátis no navegador."
        : "Swat the fly with a flip-flop in 30 seconds! Free reflex game in your browser.",
      url: isPt
        ? "https://acerteamosca.com.br/jogos/acerteamosca"
        : "https://nailedthefly.com/jogos/acerteamosca",
    },
  };
}

function buildJsonLd(locale) {
  const isPt = locale === "pt";
  return {
    "@context": "https://schema.org",
    "@type": "VideoGame",
    name: isPt ? "Acerte a Mosca" : "Nailed The Fly",
    description: isPt
      ? "Acerte a mosca com o chinelo em 30 segundos! Jogo de reflexo online grátis."
      : "Swat the fly with a flip-flop in 30 seconds! Free online reflex game.",
    url: isPt
      ? "https://acerteamosca.com.br/jogos/acerteamosca"
      : "https://nailedthefly.com/jogos/acerteamosca",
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
    title: "Sobre o Acerte a Mosca",
    intro:
      "Acerte a Mosca é o jogo de reflexo que deu nome a esta plataforma. Uma mosca chata voa pela tela, e você tem 30 segundos para acertá-la com o chinelo o máximo de vezes que conseguir. Simples assim — mas fácil mesmo não é: a mosca acelera com o tempo, desvia quando você erra por pouco, e o combo pode mudar tudo na sua pontuação. Jogue grátis online, direto no navegador.",
    details: [
      {
        summary: "Como jogar",
        body: [
          "Existe uma mosca só, e ela não vai embora: fica voando pela tela a rodada inteira. Clique ou toque nela; a cada acerto, ela foge em disparada por um instante e depois volta a voar. Acertos seguidos, sem nenhum clique errado, formam um combo que multiplica os pontos — cada acerto vale 100 pontos vezes o combo, até 10×.",
          "O jogo fica mais difícil conforme o relógio corre: a mosca voa cada vez mais rápido, e no fim da rodada está mais de quatro vezes mais veloz do que no começo. Qualquer clique fora da mosca zera o combo, e um clique que passa raspando ainda a faz desviar. Fique de olho no multiplicador — manter a sequência vale mais do que sair clicando.",
        ],
      },
      {
        summary: "Controles",
        body: [
          "No computador, use o clique do mouse para acertar a mosca assim que ela aparecer na tela. No celular ou tablet, um toque rápido com o dedo é suficiente — o chinelo voa na direção do toque.",
          "O acerto só conta quando o clique cai sobre a mosca, e ela fica menor quando voa para o fundo da tela — mas, lá no fundo, cada acerto vale um pouco mais.",
        ],
      },
      {
        summary: "Dicas e estratégias",
        body: [
          "Antes de clicar, acompanhe a mosca por um instante: ela faz curvas e muda de direção, e clicar onde ela estava é a forma mais comum de perder o combo. Mantenha o cursor (ou o dedo) perto do centro da tela para encurtar o caminho até qualquer ponto. Manter o multiplicador de combo ativo vale muito mais do que correr atrás de pontos soltos, então, na dúvida, espere o próximo momento seguro em vez de arriscar. Se perceber que está ficando nervoso e errando, desacelere um segundo para respirar — reflexo funciona pior sob tensão excessiva.",
        ],
      },
      {
        summary: "Origem do gênero",
        body: [
          "O gênero \"whack-a-mole\" nasceu nos fliperamas japoneses dos anos 1970. O Mogura Taiji (literalmente \"derrote a toupeira\"), lançado em 1976 pela Bandai Namco, foi o pioneiro: martelo de espuma, toupeiras mecânicas que subiam e desciam, filas enormes. A mecânica é tão simples e viciante que sobreviveu às arcades, chegou ao computador e hoje vive no celular.",
          "Acerte a Mosca é o jogo original desta plataforma, criado por Alex Marra em 2024. Foi o pretexto que fez o site existir — e o nome acabou sendo tão bom que ficou como identidade de toda a plataforma. Aqui a toupeira virou mosca, o martelo virou chinelo, e o fliperama virou o navegador online grátis que você está usando agora.",
        ],
      },
    ],
  },
  en: {
    title: "About Nailed The Fly",
    intro:
      "Nailed The Fly is the reflex game that gave this platform its name. An annoying fly buzzes around the screen and you have 30 seconds to swat it with a flip-flop as many times as you can. Sounds simple — but it isn't, not really: the fly speeds up over time, dodges your near misses, and keeping a combo streak can change your score completely. Play free online, straight in your browser.",
    details: [
      {
        summary: "How to play",
        body: [
          "There is a single fly, and it never leaves: it keeps flying around the screen for the whole round. Click or tap it; after each hit it darts away for a moment and then flies on. Consecutive hits, with no missed clicks, build a combo that multiplies your points — each hit is worth 100 points times the combo, up to 10×.",
          "The game gets harder as the clock runs: the fly gets faster and faster, and by the end of the round it is more than four times as fast as at the start. Any click that misses the fly resets the combo, and a near miss also makes it dodge. Keep an eye on your combo multiplier — keeping the streak is worth more than clicking around.",
        ],
      },
      {
        summary: "Controls",
        body: [
          "On desktop, use a mouse click to nail the fly the moment it shows up. On mobile or tablet, a quick tap does the job — the flip-flop swings in the direction of your touch.",
          "A hit only counts when your click lands on the fly, and it gets smaller when it flies into the background — but back there each hit is worth a little more.",
        ],
      },
      {
        summary: "Tips and strategies",
        body: [
          "Before clicking, follow the fly for a moment: it curves and changes direction, and clicking where it used to be is the most common way to lose a combo. Keep your cursor (or finger) near the center of the screen to shorten the trip to any spot. Keeping your combo multiplier alive is worth far more than chasing loose points, so when in doubt wait for the next safe moment instead of gambling. If you notice yourself getting tense and missing, take a half-second breath — reflexes actually slow down under excessive stress.",
        ],
      },
      {
        summary: "Origin of the genre",
        body: [
          "The whack-a-mole genre was born in Japanese arcades in the 1970s. Mogura Taiji (literally \"Defeat the Mole\"), released in 1976 by what is now Bandai Namco, was the pioneer: foam mallet, mechanical moles popping up and down, massive queues. The mechanic is so simple and addictive it outlived the arcades, moved to computers, and now lives happily in mobile browsers.",
          "Nailed The Fly is this platform's original game, created by Alex Marra in 2024. It was the excuse that made the whole site exist — and the name was catchy enough to become the identity of the entire platform. Here the mole became a fly, the mallet became a flip-flop, and the arcade cabinet became the free online browser game you're playing right now.",
        ],
      },
    ],
  },
};

export default async function AcerteAMoscaPage({ params }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const jsonLd = buildJsonLd(locale);

  return (
    <>
      <JsonLd data={jsonLd} />
      <GameClient />
      <GameInfo slug="acerteamosca" content={content} locale={locale} />
      <AdBanner placement="game_footer" />
    </>
  );
}
