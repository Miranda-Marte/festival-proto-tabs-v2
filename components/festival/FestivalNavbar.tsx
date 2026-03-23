import Image from "next/image";
import Link from "next/link";
import styles from "./festival-navbar.module.css";

const PROFILE_IMG =
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=96&h=96&q=80";

function IconSearch() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
      <circle cx="11" cy="11" r="7" />
      <path d="M20 20l-4-4" />
    </svg>
  );
}

function IconLocation() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" aria-hidden>
      <path d="M12 21s-6-5.33-6-10a6 6 0 1 1 12 0c0 4.67-6 10-6 10z" />
      <circle cx="12" cy="11" r="2" />
    </svg>
  );
}

function IconMenu() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

type FestivalNavbarProps = {
  /** Cuando true, el header no es sticky por sí solo (va dentro de un bloque sticky en la plan page). */
  embedSticky?: boolean;
};

export function FestivalNavbar({ embedSticky = false }: FestivalNavbarProps) {
  return (
    <header
      className={embedSticky ? `${styles.root} ${styles.rootEmbed}` : styles.root}
    >
      <div className={styles.inner}>
        <div className={styles.leftCluster}>
          <Link href="/" className={styles.logo}>
            fever
          </Link>

          <nav className={styles.navDesktop} aria-label="Primary">
            <button type="button" className={styles.navBtn}>
              <span className={styles.navIcon} aria-hidden>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M12 21s-6-5.33-6-10a6 6 0 1 1 12 0c0 4.67-6 10-6 10z" />
                  <circle cx="12" cy="11" r="2" />
                </svg>
              </span>
              Madrid
            </button>
            <button type="button" className={styles.navBtn}>
              <span className={styles.navIcon} aria-hidden>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <rect x="3" y="3" width="7" height="7" rx="1" />
                  <rect x="14" y="3" width="7" height="7" rx="1" />
                  <rect x="3" y="14" width="7" height="7" rx="1" />
                  <rect x="14" y="14" width="7" height="7" rx="1" />
                </svg>
              </span>
              Categories
            </button>
          </nav>
        </div>

        <span className={styles.vRuleSearch} aria-hidden />

        <div className={styles.searchWrap}>
          <label className={styles.searchLabel}>
            <span className={styles.srOnly}>Search</span>
            <span className={styles.searchIcon} aria-hidden>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <circle cx="11" cy="11" r="7" />
                <path d="M20 20l-4-4" />
              </svg>
            </span>
            <input
              type="search"
              className={styles.searchInput}
              placeholder="Search for Seoul"
              readOnly
            />
          </label>
        </div>

        <div className={styles.actionsDesktop}>
          <button type="button" className={styles.iconBtn} aria-label="Language">
            <span className={styles.globe} aria-hidden>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <circle cx="12" cy="12" r="10" />
                <path d="M2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20" />
              </svg>
            </span>
            EN
          </button>
          <span className={styles.vRuleActions} aria-hidden />
          <button type="button" className={styles.iconBtnOnly} aria-label="Favorites">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
          </button>
          <button type="button" className={styles.avatarBtn} aria-label="Account">
            <Image
              className={styles.avatarImg}
              src={PROFILE_IMG}
              alt=""
              width={36}
              height={36}
              sizes="36px"
            />
          </button>
        </div>

        {/* Fever-style mobile: logo | search · location · avatar+badge · menu */}
        <div className={styles.actionsMobile} role="toolbar" aria-label="Quick actions">
          <button type="button" className={styles.iconBtnMobile} aria-label="Search">
            <IconSearch />
          </button>
          <button type="button" className={styles.iconBtnMobile} aria-label="Location">
            <IconLocation />
          </button>
          <button type="button" className={styles.avatarBtnMobile} aria-label="Account">
            <span className={styles.avatarOnlineBadge} aria-hidden />
            <Image
              className={styles.avatarImg}
              src={PROFILE_IMG}
              alt=""
              width={32}
              height={32}
              sizes="32px"
            />
          </button>
          <button type="button" className={styles.iconBtnMobile} aria-label="Open menu">
            <IconMenu />
          </button>
        </div>
      </div>
    </header>
  );
}
