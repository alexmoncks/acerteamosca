"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { SITE_HOST, localeUrl } from "@/lib/seo";

export default function Navbar() {
  const t = useTranslations("navbar");
  const locale = useLocale();
  const pathname = usePathname();
  const isKungFu = pathname === "/jogos/kungfucastle";
  const nextLocale = locale === "pt" ? "en" : "pt";

  // Cada idioma mora no próprio domínio, então trocar de idioma é trocar de
  // site: o link sai absoluto (é o que o buscador e quem não tem JS veem).
  // Fora dos domínios de produção (localhost, prévia) os dois idiomas estão
  // no mesmo host, em "/" e "/en", e o clique fica nele.
  const switchHref = localeUrl(nextLocale, pathname);
  const onSwitchClick = (e) => {
    const host = window.location.hostname.replace(/^www\./, "");
    if (host === SITE_HOST.pt || host === SITE_HOST.en) return;
    e.preventDefault();
    const rest = pathname === "/" ? "" : pathname;
    window.location.assign(nextLocale === "en" ? `/en${rest}` : rest || "/");
  };

  return (
    <nav style={{
      position: "fixed",
      top: 0,
      left: 0,
      right: 0,
      height: 48,
      background: "rgba(5,5,16,0.85)",
      backdropFilter: "blur(10px)",
      borderBottom: "1px solid rgba(0,240,255,0.1)",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "0 20px",
      zIndex: 1000,
    }}>
      {/* aria-label: abaixo de 480px o texto da marca some (display:none em
          .nav-brand-text) e sobraria só o emoji, lido como "sandália". */}
      <Link href="/" aria-label={t("brand")} style={{
        display: "flex",
        alignItems: "center",
        gap: 10,
        textDecoration: "none",
      }}>
        <span aria-hidden="true" style={{ fontSize: 22 }}>🩴</span>
        <span className="nav-brand-text" style={{
          fontFamily: "'Press Start 2P', monospace",
          fontSize: 11,
          color: "#00f0ff",
          textShadow: "0 0 8px rgba(0,240,255,0.4)",
          letterSpacing: 2,
        }}>
          {t("brand")}
        </span>
      </Link>

      <div className="nav-links" style={{ display: "flex", alignItems: "center", gap: 8 }}>
        {/* Menu do topo (auditoria AdSense de 01/12/2026): o catálogo e o
            Kung Fu Castle ficam a um clique de qualquer página, no HTML do
            servidor. Antes só havia "← JOGOS" fora da home, apontando para a
            própria home. O rótulo longo do Kung Fu Castle dá lugar ao curto
            em tela estreita (globals.css, .nav-label-*). */}
        <Link
          href="/jogos"
          aria-current={pathname === "/jogos" ? "page" : undefined}
          style={navLinkStyle(pathname === "/jogos", "#00f0ff")}
        >
          {t("games")}
        </Link>
        <Link
          href="/jogos/kungfucastle"
          aria-current={isKungFu ? "page" : undefined}
          style={navLinkStyle(isKungFu, "#ffb000")}
        >
          <span aria-hidden="true">🥋</span>
          <span className="nav-label-full">{t("kungfu")}</span>
          <span className="nav-label-short">{t("kungfuShort")}</span>
        </Link>

        <a
          href={switchHref}
          hrefLang={nextLocale === "pt" ? "pt-BR" : "en"}
          lang={nextLocale === "pt" ? "pt-BR" : "en"}
          aria-label={nextLocale === "pt" ? "Versão em português" : "English version"}
          onClick={onSwitchClick}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 4,
            padding: "6px 10px",
            background: "rgba(255,255,255,0.05)",
            border: "1px solid rgba(255,255,255,0.15)",
            borderRadius: 6,
            color: "#ccd6f6",
            fontFamily: "'Press Start 2P', monospace",
            fontSize: 7,
            cursor: "pointer",
            transition: "all 0.2s",
            textDecoration: "none",
          }}
        >
          {locale === "pt" ? "EN" : "PT"}
        </a>
      </div>
    </nav>
  );
}

function navLinkStyle(active, color) {
  return {
    display: "flex",
    alignItems: "center",
    gap: 6,
    padding: "6px 10px",
    background: active ? `${color}26` : `${color}14`,
    border: `1px solid ${active ? color : `${color}40`}`,
    borderRadius: 6,
    color,
    fontFamily: "'Press Start 2P', monospace",
    fontSize: 8,
    letterSpacing: 1,
    textDecoration: "none",
    whiteSpace: "nowrap",
    transition: "all 0.2s",
  };
}
