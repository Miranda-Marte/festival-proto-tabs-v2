"use client";

import Image from "next/image";
import {
  OVERVIEW_ADDRESS,
  OVERVIEW_DESCRIPTION,
  OVERVIEW_INTRO_BOLD,
  OVERVIEW_INTRO_LEAD,
  OVERVIEW_MAP_EMBED_SRC,
  OVERVIEW_MINORS_LINK_HREF,
  OVERVIEW_MINORS_LINK_LABEL,
  OVERVIEW_POSTER_HEIGHT,
  OVERVIEW_POSTER_IMAGE,
  OVERVIEW_POSTER_WIDTH,
  OVERVIEW_VENUE_BODY,
  OVERVIEW_VENUE_IMAGE,
  OVERVIEW_VENUE_NAME,
  OVERVIEW_GENERAL_INFO,
} from "@/data/overviewContent";
import styles from "./overview.module.css";

function IconHeadset({ className }: { className?: string }) {
  return (
    <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M4 14v3a2 2 0 0 0 2 2h1M20 14v3a2 2 0 0 1-2 2h-1M4 14a8 8 0 0 1 16 0M9 18v2M15 18v2"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path d="M8 14h.01M16 14h.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function IconBuilding({ className }: { className?: string }) {
  return (
    <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M3 21h18M5 21V7l7-4 7 4v14M9 21v-4h6v4M9 11h.01M12 11h.01M15 11h.01"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function IconPin({ className }: { className?: string }) {
  return (
    <svg className={className} width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path
        d="M12 21s7-4.5 7-10a7 7 0 1 0-14 0c0 5.5 7 10 7 10z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="11" r="2" fill="currentColor" />
    </svg>
  );
}

export function OverviewSection() {
  return (
    <div className={styles.overview}>
      <div className={styles.narrow}>
        <p className={styles.intro}>
          {OVERVIEW_INTRO_LEAD}{" "}
          <strong className={styles.introBold}>{OVERVIEW_INTRO_BOLD}</strong>
        </p>

        <section className={styles.block} aria-labelledby="overview-general">
          <h2 id="overview-general" className={styles.heading}>
            General Info
          </h2>
          <ul className={styles.infoList}>
            {OVERVIEW_GENERAL_INFO.map((row) => (
              <li key={row.label} className={styles.infoListItem}>
                <span className={styles.infoIcon} aria-hidden>
                  {row.icon}
                </span>
                <span>
                  <strong className={styles.infoLabel}>{row.label}:</strong> {row.text}
                </span>
              </li>
            ))}
            <li className={styles.infoListItem}>
              <span className={styles.infoIcon} aria-hidden>
                👤
              </span>
              <span>
                <strong className={styles.infoLabel}>Minors:</strong> Guests under 18 must be
                accompanied by an adult and may need a{" "}
                <a
                  href={OVERVIEW_MINORS_LINK_HREF}
                  className={styles.link}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {OVERVIEW_MINORS_LINK_LABEL}
                </a>
                .
              </span>
            </li>
          </ul>
        </section>
      </div>

      <figure className={styles.posterFigure}>
        <Image
          className={styles.posterImg}
          src={OVERVIEW_POSTER_IMAGE}
          alt="Awakenings Festival 2026 — first artists announcement"
          width={OVERVIEW_POSTER_WIDTH}
          height={OVERVIEW_POSTER_HEIGHT}
          sizes="(min-width: 901px) min(68vw, 44rem), 100vw"
          quality={100}
          priority
        />
      </figure>

      <div className={styles.narrow}>
      <section className={styles.block} aria-labelledby="overview-description">
        <h2 id="overview-description" className={styles.heading}>
          Description
        </h2>
        <p className={styles.bodyText}>
          {OVERVIEW_DESCRIPTION}
          <a href="https://feverup.com" className={styles.link} target="_blank" rel="noopener noreferrer">
            Privacy Policy
          </a>
          .
        </p>
      </section>

      <section className={styles.block} aria-labelledby="overview-help">
        <h2 id="overview-help" className={styles.headingWithIcon}>
          <IconHeadset className={styles.headingIcon} aria-hidden />
          Need help?
        </h2>
        <p className={styles.bodyText}>
          Contact Support{" "}
          <a href="mailto:support@feverup.com" className={styles.link}>
            here
          </a>
          .
        </p>
      </section>

      <section className={styles.block} aria-labelledby="overview-venue">
        <h2 id="overview-venue" className={styles.headingWithIcon}>
          <IconBuilding className={styles.headingIcon} aria-hidden />
          About the venue
        </h2>
        <div className={styles.venueGrid}>
          <div className={styles.venueText}>
            <h3 className={styles.subheading}>{OVERVIEW_VENUE_NAME}</h3>
            <p className={styles.bodyText}>{OVERVIEW_VENUE_BODY}</p>
            <a href="https://feverup.com" className={styles.link} target="_blank" rel="noopener noreferrer">
              Read more
            </a>
          </div>
          <div className={styles.venuePhoto}>
            <Image
              className={styles.venueImg}
              src={OVERVIEW_VENUE_IMAGE}
              alt="Open-air festival terrain and crowd"
              width={900}
              height={600}
              sizes="(max-width: 900px) 100vw, 420px"
            />
          </div>
        </div>
      </section>

      <section className={styles.block} aria-labelledby="overview-getting">
        <h2 id="overview-getting" className={styles.headingWithIcon}>
          <IconPin className={styles.headingIcon} aria-hidden />
          Getting there
        </h2>
        <div className={styles.gettingGrid}>
          <div className={styles.gettingAddress}>
            <h3 className={styles.subheading}>{OVERVIEW_VENUE_NAME}</h3>
            <p className={styles.addressLines}>{OVERVIEW_ADDRESS}</p>
          </div>
          <div className={styles.mapWrap}>
            <iframe
              title="Venue location map"
              className={styles.mapIframe}
              src={OVERVIEW_MAP_EMBED_SRC}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
      </div>
    </div>
  );
}
