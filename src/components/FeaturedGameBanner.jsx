import { Link } from "@/i18n/navigation";
import "./FeaturedGameBanner.css";

/**
 * Banner de destaque da home. O 3INVADER e o Kung Fu Castle usam o mesmo
 * componente, só mudam cor, fundo, textos e a arte da direita.
 */
export default function FeaturedGameBanner({
  href,
  title,
  line1,
  line2,
  line3,
  cta,
  accent,
  titleColor,
  backgroundImage,
  art,
  floatArt = false,
}) {
  return (
    <Link
      href={href}
      className="featured-game-banner"
      style={{
        borderColor: accent,
        boxShadow: `0 0 30px ${accent}4d`,
      }}
    >
      <div
        className="featured-game-banner__bg"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      />
      <div className="featured-game-banner__shade" />
      <div className="featured-game-banner__inner">
        <div className="featured-game-banner__copy">
          <h2
            className="featured-game-banner__title"
            style={{
              color: titleColor,
              textShadow: `0 0 20px ${accent}80`,
            }}
          >
            {title}
          </h2>
          <p className="featured-game-banner__lines">
            {line1}
            <br />
            {line2}
            <br />
            {line3}
          </p>
          <span
            className="featured-game-banner__cta"
            style={{
              background: accent,
              boxShadow: `0 0 15px ${accent}66`,
            }}
          >
            {cta} &gt;&gt;
          </span>
        </div>
        <div className="featured-game-banner__art">
          <div className={floatArt ? "featured-game-banner__float" : undefined}>
            {art}
          </div>
        </div>
      </div>
    </Link>
  );
}
