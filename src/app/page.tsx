import Image from "next/image";
import { LangToggle, ThemeToggle } from "@/components/Controls";
import { ArrowUpRightIcon, BagIcon, DMark, SOCIAL_ICONS } from "@/components/icons";
import { T } from "@/components/T";
import type { CopyKey } from "@/lib/i18n";
import { MARKETPLACE, SOCIALS } from "@/lib/links";

const delay = (seconds: number) => ({ animationDelay: `${seconds}s` });

const RIBBON: CopyKey[] = ["ribbon1", "ribbon2", "ribbon3", "ribbon4"];

// One half of the marquee; it's rendered twice so the loop is seamless, and
// repeated inside so a half is always wider than a wide desktop screen.
function RibbonHalf() {
  return (
    <div className="ribbon-half">
      {[0, 1, 2].flatMap((n) =>
        RIBBON.map((k) => (
          <span key={`${n}-${k}`} className="ribbon-item">
            <span className="star">✦</span>
            <T k={k} />
          </span>
        )),
      )}
    </div>
  );
}

export default function Home() {
  return (
    <div className="page">
      <div className="bg" aria-hidden="true">
        <span className="orb orb-1" />
        <span className="orb orb-2" />
        <span className="orb orb-3" />
        <span className="dots" />
      </div>

      <header className="topbar">
        <LangToggle />
        <ThemeToggle />
      </header>

      <main className="wrap">
        <section className="profile">
          <div className="logo-wrap fade-up">
            <div className="logo-ring">
              <div className="logo-inner">
                <Image src="/medianetwork.jpg" alt="Dojology Media Network logo" width={112} height={112} priority />
              </div>
            </div>
          </div>

          <h1 className="name fade-up" style={delay(0.08)}>
            Dojology
            <span className="name-grad">Media Network</span>
          </h1>

          <p className="tagline fade-up" style={delay(0.14)}>
            <T k="taglineA" /> <span className="hl"><T k="taglineB" /></span>
          </p>
        </section>

        <a className="feature fade-up" style={delay(0.22)} href={MARKETPLACE.href} target="_blank" rel="noopener">
          <DMark className="feature-mark" />
          <span className="feature-icon">
            <BagIcon className="size-5" />
          </span>
          <span className="feature-text">
            <span className="feature-title">
              <T k="marketTitle" />
            </span>
            <span className="feature-sub">
              <T k="marketSub" />
            </span>
          </span>
          <span className="feature-go" aria-hidden="true">
            <ArrowUpRightIcon className="size-[18px]" />
          </span>
        </a>

        <p className="section-label fade-up" style={delay(0.3)}>
          <T k="follow" />
        </p>

        <ul className="socials">
          {SOCIALS.map(({ id, label, href }, i) => {
            const Icon = SOCIAL_ICONS[id];
            return (
              <li key={id} className="fade-up" style={delay(0.36 + i * 0.07)}>
                <a className="social" href={href} target="_blank" rel="noopener">
                  <span className="social-icon">
                    <Icon className="size-5" />
                  </span>
                  <span className="social-text">
                    <span className="social-name">{label}</span>
                    <span className="social-sub">
                      <T k={id} />
                    </span>
                  </span>
                  <span className="social-go" aria-hidden="true">
                    <ArrowUpRightIcon className="size-4" />
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </main>

      <div className="ribbon" aria-hidden="true">
        <div className="ribbon-track">
          <RibbonHalf />
          <RibbonHalf />
        </div>
      </div>

      <footer className="footer">© {new Date().getFullYear()} Dojology Media Network</footer>
    </div>
  );
}
