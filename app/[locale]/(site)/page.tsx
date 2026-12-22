import Link from "next/link";
import { ArrowUpLeft, BookOpen, Gamepad2, Layers, Monitor, Smartphone, Sparkles } from "lucide-react";
import { Ticker } from "@/components/Ticker";
import { getSiteData } from "@/lib/store";
import { resolveLocale, dict, localHref } from "@/lib/i18n-server";
import styles from "./page.module.css";

export const dynamic = "force-dynamic";

const pathIcons = [<Monitor size={22} key="m" />, <Gamepad2 size={22} key="g" />, <Sparkles size={22} key="a" />];

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = dict(locale);
  const resolved = resolveLocale(locale);
  const data = await getSiteData();
  const [apps, games, ai] = data.sections;
  const paths = [
    { slug: "apps", label: t.navApps, en: "APP DEVELOPMENT", desc: t.pathAppsDesc },
    { slug: "games", label: t.navGames, en: "GAME DEVELOPMENT", desc: t.pathGamesDesc },
    { slug: "ai", label: t.navAi, en: "ARTIFICIAL INTELLIGENCE", desc: t.pathAiDesc },
  ];
  const showcase = [
    { href: "/apps", eyebrow: "APPLICATIONS", title: t.navApps, meta: `${apps.packages.length} ${t.packagesLabel}`, icon: <Layers size={15} />, image: "/images/show-apps.jpg" },
    { href: "/games", eyebrow: "GAMES", title: t.navGames, meta: `${games.packages.length} ${t.packagesLabel}`, icon: <Gamepad2 size={15} />, image: "/images/show-games.jpg" },
    { href: "/ai", eyebrow: "ARTIFICIAL INTELLIGENCE", title: t.navAi, meta: `${ai.packages.length} ${t.packagesLabel}`, icon: <BookOpen size={15} />, image: "/images/show-ai.jpg" },
  ];

  return (
    <>
      <section className={styles.hero}>
        <div className={styles.heroBackdrop} aria-hidden="true" />
        <div className={`${styles.heroGrid} grid-bg`} aria-hidden="true" />
        <div className={styles.heroLion} aria-hidden="true">
          <img src="/images/lion-cutout.png" alt="" />
        </div>
        <div className={`container ${styles.heroInner}`}>
          <div className={styles.heroText}>
            <span className="eyebrow">{t.heroEyebrow}</span>
            <h1 className={`display-en ${styles.heroTitle}`} dir="ltr">
              {t.heroTitle1}
              <br />
              {t.heroTitle2}
            </h1>
            <p className={styles.heroLead}>{t.heroLead}</p>
            <div className={styles.heroActions}>
              <Link href={localHref(resolved, "/contact")} className="btn">
                {t.heroStart}
                <ArrowUpLeft size={18} />
              </Link>
              <Link href="#expertise" className="btn btn-outline">
                {t.heroExplore}
              </Link>
            </div>
          </div>
        </div>

        <div className={`container ${styles.heroStrip}`}>
          <div className={styles.platforms}>
            <span className="mono">{t.buildFor}:</span>
            <span className={styles.platform}><Monitor size={16} /></span>
            <span className={styles.platform}><Smartphone size={16} /></span>
            <span className={styles.platform}><Gamepad2 size={16} /></span>
          </div>
          <span className={`mono ${styles.scrollHint}`}>{t.scrollExplore} ↓</span>
        </div>
      </section>

      <section id="expertise" className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">EXPERTISE</span>
            <h2 className="section-title">{t.expertiseTitle}</h2>
            <p className="section-lead">{t.expertiseLead}</p>
          </div>
          <div className={styles.expertiseGrid}>
            <div className={styles.artPanel}>
              <img src="/images/lion-cutout.png" alt="AWS" />
              <span className={styles.artTag}>[ {t.since} ]</span>
              <div className={styles.artCaption}>
                <span className={styles.artMark}>AWS</span>
                <span className={styles.artSub}>DIGITAL STUDIO · 2026</span>
              </div>
            </div>
            <div className={styles.paths}>
              {paths.map((path, index) => (
                <Link key={path.slug} href={localHref(resolved, `/${path.slug}`)} className={styles.pathRow}>
                  <span className={styles.pathIcon}>{pathIcons[index]}</span>
                  <span className={styles.pathText}>
                    <span className={styles.pathTitle}>{path.label}</span>
                    <span className={styles.pathEn}>{path.en}</span>
                    <span className={styles.pathDesc}>{path.desc}</span>
                  </span>
                  <span className={styles.pathArrow}><ArrowUpLeft size={18} /></span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Ticker items={[t.navApps, t.navGames, t.navAi, t.coursesLabel, t.packagesLabel]} />

      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">WHAT WE DO</span>
            <h2 className="section-title">{t.whatWeDoTitle}</h2>
            <p className="section-lead">{t.whatWeDoLead}</p>
          </div>
          <div className={styles.showcase}>
            {showcase.map((card) => (
              <Link key={card.href} href={localHref(resolved, card.href)} className={styles.showCard}>
                <img src={card.image} alt="" className={styles.showImage} />
                <span className={styles.showOverlay} />
                <span className={styles.showBody}>
                  <span className={styles.showEyebrow}>{card.eyebrow}</span>
                  <span className={styles.showTitle}>{card.title}</span>
                  <span className={styles.showMeta}>{card.icon}{card.meta}</span>
                </span>
                <span className={styles.showArrow}><ArrowUpLeft size={20} /></span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.statement}>
        <span className={styles.statementMark} aria-hidden="true">AWS</span>
        <div className={`container ${styles.statementInner}`}>
          <span className={styles.statementEyebrow}>[ AWS IN MOTION ]</span>
          <h2 className={styles.statementTitle}>
            {t.ctaStatementTitle1}
            <br />
            {t.ctaStatementTitle2}
          </h2>
          <div className={styles.statementRow}>
            <p className={styles.statementText}>{t.ctaStatementText}</p>
            <Link href={localHref(resolved, "/contact")} className={styles.statementButton}>
              {t.ctaStatementButton}
              <ArrowUpLeft size={18} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
