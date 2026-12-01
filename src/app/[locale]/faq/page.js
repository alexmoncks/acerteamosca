import { setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { localeUrl, pageAlternates, siteName } from "@/lib/seo";
import { jsonLdHtml } from "@/lib/json-ld";

// Perguntas frequentes do site (/faq), no HTML do servidor, com FAQPage.
//
// Auditoria AdSense de 01/12/2026: as dúvidas que valem para o site inteiro
// (cadastro, dados, celular, instalar o app, salas online, recordes) não
// estavam respondidas em lugar nenhum — o FAQ da home tem seis respostas
// curtas. Tudo aqui foi conferido no código e na Política de Privacidade:
// - cadastro: src/components/RegisterModal.jsx (nome e e-mail obrigatórios,
//   WhatsApp opcional, caixa de consentimento), pedido por 13 jogos via
//   src/hooks/useJogador.js; o Kung Fu Castle não usa o cadastro;
// - recordes locais: localStorage em Game2048, DeepAttack, TiroAoAlvo,
//   BrickBreaker e ThreeInvader;
// - salas online: Pong, Ships, MemoryGame, Game2048 e BatalhaNaval;
// - app: manifest.json + sw.js no layout e o aviso de instalação
//   (src/components/InstallPrompt.jsx).

export async function generateMetadata({ params }) {
  const { locale } = await params;
  const isPt = locale === "pt";
  // Sem a marca: o titleTemplate do layout ("%s | Acerte a Mosca") já a
  // acrescenta no <title>. O og:title não passa pelo template e leva a marca.
  const title = isPt ? "Perguntas frequentes" : "Frequently asked questions";
  const ogTitle = `${title} | ${siteName(locale)}`;
  const description = isPt
    ? "Respostas sobre o Acerte a Mosca: cadastro e dados, jogar no celular, instalar como app, salas online com amigos, recordes salvos e o que fazer quando um jogo não carrega."
    : "Answers about Nailed The Fly: registration and data, playing on a phone, installing it as an app, online rooms with friends, saved records and what to do when a game does not load.";
  return {
    title,
    description,
    robots: { index: true, follow: true },
    alternates: pageAlternates(locale, "/faq"),
    openGraph: {
      type: "website",
      locale: isPt ? "pt_BR" : "en_US",
      url: localeUrl(locale, "/faq"),
      siteName: siteName(locale),
      title: ogTitle,
      description,
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: siteName(locale) }],
    },
  };
}

const PT = {
  title: "Perguntas frequentes",
  intro: "As dúvidas mais comuns de quem joga no Acerte a Mosca, reunidas num lugar só. As perguntas sobre um jogo específico (regras, controles, estratégia) estão no fim da página de cada jogo.",
  sections: [
    {
      h: "Sobre o site",
      items: [
        { q: "O Acerte a Mosca é gratuito?", a: "Sim. Todos os jogos são gratuitos e o site é mantido pela receita de publicidade. Os anúncios ficam fora da área do jogo e dos controles, para não atrapalhar a partida nem provocar cliques sem querer." },
        { q: "Preciso baixar ou instalar alguma coisa?", a: "Não. Os jogos rodam no navegador, no computador ou no celular. Basta um navegador atualizado, como Chrome, Firefox, Safari ou Edge." },
        { q: "Quantos jogos existem e quais são?", a: "São 13 jogos publicados — Acerte a Mosca, Pong, Ships, Wordle BR, Jogo da Memória, 2048, Bubble Shooter, Deep Attack, Jogo do Jacaré, Tiro ao Alvo, Batalha Naval, Brick Breaker e 3INVADER — e o Kung Fu Castle, que está em desenvolvimento. O catálogo completo, com um resumo de cada jogo, está na página Jogos." },
        { q: "O site tem versão em inglês?", a: "Tem. A versão em inglês fica em nailedthefly.com, com os mesmos jogos. O botão EN, no topo de qualquer página, leva para a mesma página no outro idioma." },
      ],
    },
    {
      h: "Cadastro e privacidade",
      items: [
        { q: "Por que alguns jogos pedem cadastro?", a: "Antes da primeira partida, os jogos pedem um cadastro rápido de jogador. Ele serve para guardar suas pontuações e rankings. Depois de feito, um cookie mantém você identificado e o cadastro vale para todos os jogos do site. O Kung Fu Castle, em desenvolvimento, não pede cadastro." },
        { q: "Quais dados o cadastro pede?", a: "Nome e e-mail são obrigatórios; o WhatsApp é opcional. Você também precisa marcar a caixa de consentimento, que explica que os dados serão usados para o cadastro no jogo conforme a Política de Privacidade e a LGPD." },
        { q: "Como peço para apagar ou corrigir meus dados?", a: "Escreva para o e-mail indicado na página de Contato com \"LGPD\" no assunto. Você pode pedir acesso, correção, exclusão ou portabilidade dos seus dados; os detalhes e os prazos estão na Política de Privacidade." },
        { q: "Crianças podem jogar?", a: "O site é voltado ao público em geral, e não coletamos de propósito dados de menores de 13 anos. Se você é responsável por uma criança e encontrou um cadastro dela, escreva para nós e os dados serão removidos." },
      ],
    },
    {
      h: "Jogar no celular e instalar o app",
      items: [
        { q: "Os jogos funcionam no celular?", a: "Sim. Os jogos aceitam toque: nos de reflexo e de puzzle você toca ou desliza na própria tela, e nos de ação aparecem botões de controle dedicados. Alguns modos, como o Pong para dois jogadores no mesmo teclado, existem só no computador." },
        { q: "Dá para instalar o Acerte a Mosca como aplicativo?", a: "Dá. O site é um app web instalável (PWA). No Android, o Chrome oferece a instalação pelo aviso do próprio site ou pelo menu do navegador. No iPhone e no iPad, toque em Compartilhar e depois em \"Adicionar à Tela de Início\". O ícone abre o site em tela cheia, como um app." },
        { q: "Um jogo não carrega ou travou. O que faço?", a: "Recarregue a página e confira se o navegador está atualizado. Nos modos online, os dois jogadores precisam de conexão estável durante toda a partida. Se o problema continuar, conte para nós pela página de Contato qual jogo, qual navegador e qual sistema você usa e o que aconteceu — isso ajuda a reproduzir o erro." },
      ],
    },
    {
      h: "Multiplayer e recordes",
      items: [
        { q: "Quais jogos têm multiplayer online?", a: "Pong, Ships, Batalha Naval, Jogo da Memória e 2048. Nos três primeiros você também pode treinar contra o computador antes de enfrentar outra pessoa." },
        { q: "Como jogar online com um amigo?", a: "Abra o jogo, escolha o modo online e crie uma sala. O jogo mostra um código: mande para o seu amigo, que entra na sala digitando esse código. A partida começa quando os dois estão conectados, cada um no seu aparelho." },
        { q: "Meu recorde e meu progresso ficam salvos?", a: "Alguns jogos guardam o recorde e o progresso no próprio navegador: 2048, Deep Attack, Tiro ao Alvo, Brick Breaker (incluindo os mundos liberados) e 3INVADER (incluindo a dificuldade e o volume escolhidos). Esses dados ficam no aparelho; se você limpar os dados do site ou trocar de navegador, eles não vão junto." },
      ],
    },
    {
      h: "Fale com a gente",
      items: [
        { q: "Posso sugerir um jogo ou reportar um erro?", a: "Pode, e é muito bem-vindo. Pela página de Contato você manda sugestões de jogos, relatos de erro e propostas de parceria." },
      ],
    },
  ],
  links: { games: "Ver todos os jogos", contact: "Contato", privacy: "Política de Privacidade" },
};

const EN = {
  title: "Frequently asked questions",
  intro: "The most common questions from Nailed The Fly players, in one place. Questions about a specific game (rules, controls, strategy) are at the end of each game's page.",
  sections: [
    {
      h: "About the site",
      items: [
        { q: "Is Nailed The Fly free?", a: "Yes. Every game is free and the site is funded by advertising. Ads stay outside the game area and the controls, so they do not get in the way of a match or cause accidental clicks." },
        { q: "Do I need to download or install anything?", a: "No. The games run in the browser, on a computer or a phone. All you need is an up-to-date browser such as Chrome, Firefox, Safari or Edge." },
        { q: "How many games are there?", a: "There are 13 published games — Nailed the Fly, Pong, Ships, Wordle, Memory Game, 2048, Bubble Shooter, Deep Attack, the Alligator Game, Target Shooting, Battleship, Brick Breaker and 3INVADER — plus Kung Fu Castle, which is in development. The full catalogue, with a summary of each game, is on the Games page." },
        { q: "Is there a Portuguese version?", a: "Yes. The Portuguese version lives at acerteamosca.com.br, with the same games. The PT button at the top of any page takes you to the same page in the other language." },
      ],
    },
    {
      h: "Registration and privacy",
      items: [
        { q: "Why do some games ask me to register?", a: "Before your first match, the games ask for a quick player registration. It is used to keep your scores and rankings. Once done, a cookie keeps you identified and the registration works for every game on the site. Kung Fu Castle, in development, does not ask you to register." },
        { q: "What data does registration ask for?", a: "Name and email are required; WhatsApp is optional. You also need to tick the consent box, which explains the data will be used for your player registration according to the Privacy Policy and Brazil's data protection law (LGPD)." },
        { q: "How do I ask to delete or correct my data?", a: "Write to the email listed on the Contact page with \"LGPD\" or \"GDPR\" in the subject. You can ask for access, correction, deletion or portability of your data; details and timelines are in the Privacy Policy." },
        { q: "Can children play?", a: "The site is aimed at a general audience, and we do not knowingly collect data from children under 13. If you are responsible for a child and find their registration, write to us and the data will be removed." },
      ],
    },
    {
      h: "Playing on a phone and installing the app",
      items: [
        { q: "Do the games work on a phone?", a: "Yes. The games accept touch: in reflex and puzzle games you tap or swipe on the screen itself, and action games show dedicated control buttons. Some modes, like two-player Pong on the same keyboard, are desktop-only." },
        { q: "Can I install Nailed The Fly as an app?", a: "Yes. The site is an installable web app (PWA). On Android, Chrome offers to install it through the site's own prompt or the browser menu. On iPhone and iPad, tap Share and then \"Add to Home Screen\". The icon opens the site full screen, like an app." },
        { q: "A game does not load or froze. What should I do?", a: "Reload the page and check that your browser is up to date. In online modes, both players need a stable connection for the whole match. If the problem persists, tell us through the Contact page which game, browser and operating system you use and what happened — it helps us reproduce the bug." },
      ],
    },
    {
      h: "Multiplayer and records",
      items: [
        { q: "Which games have online multiplayer?", a: "Pong, Ships, Battleship, Memory Game and 2048. In the first three you can also practise against the computer before facing another person." },
        { q: "How do I play online with a friend?", a: "Open the game, choose online mode and create a room. The game shows a code: send it to your friend, who joins by typing that code. The match starts once both are connected, each on their own device." },
        { q: "Are my records and progress saved?", a: "Some games keep your record and progress in the browser itself: 2048, Deep Attack, Target Shooting, Brick Breaker (including unlocked worlds) and 3INVADER (including your chosen difficulty and volume). That data stays on the device; if you clear the site's data or switch browsers, it does not come along." },
      ],
    },
    {
      h: "Get in touch",
      items: [
        { q: "Can I suggest a game or report a bug?", a: "Yes, and it is very welcome. Through the Contact page you can send game ideas, bug reports and partnership proposals." },
      ],
    },
  ],
  links: { games: "See all games", contact: "Contact", privacy: "Privacy Policy" },
};

function buildJsonLd(locale, c) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    name: c.title,
    url: localeUrl(locale, "/faq"),
    inLanguage: locale === "en" ? "en" : "pt-BR",
    mainEntity: c.sections.flatMap((s) =>
      s.items.map((it) => ({
        "@type": "Question",
        name: it.q,
        acceptedAnswer: { "@type": "Answer", text: it.a },
      }))
    ),
  };
}

export default async function FaqPage({ params }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const c = locale === "en" ? EN : PT;

  return (
    <article style={pageStyle}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdHtml(buildJsonLd(locale, c)) }}
      />
      <h1 style={titleStyle}>{c.title}</h1>
      <p style={pStyle}>{c.intro}</p>
      {c.sections.map((s) => (
        <section key={s.h} style={sectionStyle}>
          <h2 style={h2Style}>{s.h}</h2>
          {s.items.map((it) => (
            <div key={it.q} style={itemStyle}>
              <h3 style={h3Style}>{it.q}</h3>
              <p style={answerStyle}>{it.a}</p>
            </div>
          ))}
        </section>
      ))}
      <nav style={linksStyle} aria-label={c.title}>
        <Link href="/jogos" style={ctaStyle}>{c.links.games} →</Link>
        <Link href="/contato" style={ctaStyle}>{c.links.contact} →</Link>
        <Link href="/politica-de-privacidade" style={ctaStyle}>{c.links.privacy} →</Link>
      </nav>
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
  marginBottom: 12,
  letterSpacing: 0.5,
};

const itemStyle = {
  background: "rgba(0,240,255,0.04)",
  borderLeft: "2px solid rgba(0,240,255,0.4)",
  borderRadius: 4,
  padding: "12px 16px",
  marginBottom: 12,
};

const h3Style = {
  fontSize: 13,
  fontWeight: 700,
  color: "#ffffff",
  margin: "0 0 6px",
  lineHeight: 1.5,
};

const pStyle = { fontSize: 13, color: "#ccd6f6", marginBottom: 12 };

const answerStyle = { fontSize: 12, color: "#a8b2d1", margin: 0 };

const linksStyle = { display: "flex", flexWrap: "wrap", gap: 16, marginTop: 24 };

const ctaStyle = { fontSize: 12, color: "#00f0ff", textDecoration: "none" };
