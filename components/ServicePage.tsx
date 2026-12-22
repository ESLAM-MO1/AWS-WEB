import Link from "next/link";
import { ArrowUpLeft, Banknote, BookOpen, Package as PackageIcon } from "lucide-react";
import { getSiteData } from "@/lib/store";
import { formatPrice } from "@/lib/format";
import { resolveLocale, dict, localHref } from "@/lib/i18n-server";
import type { Section } from "@/lib/types";
import styles from "./ServicePage.module.css";

export function ServicePage({ section, locale }: { section: Section; locale: string }) {
  return <ServiceContent section={section} locale={locale} />;
}

async function ServiceContent({ section, locale: localeValue }: { section: Section; locale: string }) {
  const resolved = resolveLocale(localeValue);
  const t = dict(resolved);
  const data = await getSiteData();
  const live = data.sections.find((entry) => entry.slug === section.slug) ?? section;
  const symbol = data.settings.currencySymbol;

  return (
    <>
      <section className={styles.hero}>
        <div className={styles.heroBackdrop} aria-hidden="true">
          <img src="/images/lion-clean.png" alt="" />
        </div>
        <div className={`container ${styles.heroInner}`}>
          <span className="eyebrow">{live.nameEn}</span>
          <h1 className={styles.heroTitle}>{live.tagline}</h1>
          <p className={styles.heroLead}>{live.description}</p>
          <div className={styles.heroActions}>
            <Link href={localHref(resolved, "/contact")} className="btn">
              {t.heroStart}
              <ArrowUpLeft size={18} />
            </Link>
            <Link href="#courses" className="btn btn-outline">
              {t.coursesLabel}
            </Link>
          </div>
        </div>
      </section>

      <nav className={styles.tabs} aria-label={live.name}>
        <div className={`container ${styles.tabsInner}`}>
          <a href="#courses" className={styles.tab}>
            <BookOpen size={16} />
            {t.coursesLabel}
          </a>
          <a href="#packages" className={styles.tab}>
            <PackageIcon size={16} />
            {t.packagesLabel}
          </a>
          <Link href={localHref(resolved, "/information")} className={styles.tab}>
            <Banknote size={16} />
            {t.navInformation}
          </Link>
        </div>
      </nav>

      <section id="courses" className={`section ${styles.altSection}`}>
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">COURSES</span>
            <h2 className="section-title">{t.coursesTitle}</h2>
            <p className="section-lead">{t.coursesLead}</p>
          </div>
          <div className={styles.courseList}>
            {live.courses.map((course, index) => (
              <article className={styles.course} key={course.id}>
                <span className={styles.courseIndex}>{String(index + 1).padStart(2, "0")}</span>
                <div className={styles.courseBody}>
                  <div className={styles.courseMeta}>
                    <span>{course.level}</span>
                    <span aria-hidden="true">·</span>
                    <span>{course.duration}</span>
                  </div>
                  <h3 className={styles.courseTitle}>{course.title}</h3>
                  <p className={styles.cardText}>{course.description}</p>
                </div>
                <div className={styles.courseSide}>
                  <span className={styles.price} dir="ltr">{formatPrice(course.price, symbol)}</span>
                  <Link href={localHref(resolved, "/contact")} className={styles.cardLink}>
                    {t.enroll}
                    <ArrowUpLeft size={14} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="packages" className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">PACKAGES</span>
            <h2 className="section-title">{t.packagesTitle}</h2>
            <p className="section-lead">{t.packagesLead}</p>
          </div>
          <div className={styles.packages}>
            {live.packages.map((pack) => (
              <article className={pack.featured ? `${styles.pack} ${styles.packFeatured}` : styles.pack} key={pack.id}>
                {pack.featured && <span className={styles.packBadge}>{t.mostPopular}</span>}
                <span className={styles.packIcon}><Banknote size={20} /></span>
                <h3 className={styles.packName}>{pack.name}</h3>
                <p className={styles.cardText}>{pack.description}</p>
                <span className={styles.packPrice} dir="ltr">{formatPrice(pack.price, symbol)}</span>
                <ul className={styles.packFeatures}>
                  {pack.features.map((feature) => (
                    <li key={feature}>
                      <span className={styles.check} aria-hidden="true">✓</span>
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link href={localHref(resolved, "/contact")} className={pack.featured ? "btn" : "btn btn-outline"}>
                  {t.orderPackage}
                  <ArrowUpLeft size={16} />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
