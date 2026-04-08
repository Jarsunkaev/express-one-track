import { useEffect, useRef, useState } from 'react'
import L from 'leaflet'
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png'
import markerIcon from 'leaflet/dist/images/marker-icon.png'
import markerShadow from 'leaflet/dist/images/marker-shadow.png'
import 'leaflet/dist/leaflet.css'
import faviconPng from './assets/favicon-32x32.png'
import './App.css'

delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
})

const logoSrc = `${import.meta.env.BASE_URL}express-one-logo.png`

function ArrowIcon() {
  return (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8-8-8z" />
    </svg>
  )
}

function IconFacebook() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  )
}

function IconInstagram() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
    </svg>
  )
}

function IconLinkedIn() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  )
}

const DEMO_TRACKING_ID = 'EOHU‑7829‑1044‑5561'
const LIVE_TRACKING_URL = 'https://expressone.hu/csomagkovetes'

const HU_CENTER = [47.1625, 19.5033]

const PICKUP_CLUSTERS = [
  { lat: 47.498, lng: 19.05, label: '1.3K', size: 'lg', sub: 'MAGYARORSZÁG' },
  { lat: 47.54, lng: 19.12, label: '149', size: 'sm' },
  { lat: 46.253, lng: 20.148, label: '231', size: 'md' },
  { lat: 46.073, lng: 18.232, label: '293', size: 'md' },
  { lat: 47.687, lng: 17.65, label: '112', size: 'sm' },
  { lat: 48.104, lng: 20.79, label: '94', size: 'sm' },
  { lat: 46.84, lng: 16.84, label: '67', size: 'sm' },
  { lat: 47.235, lng: 16.622, label: '54', size: 'sm' },
]

function pickupClusterIcon(label, size, sub) {
  const dim = size === 'lg' ? 80 : size === 'md' ? 60 : 50
  const subHtml = sub
    ? `<span class="pickup-cluster-sub">${sub}</span>`
    : ''
  return L.divIcon({
    className: 'pickup-cluster-wrap',
    html: `<div class="pickup-cluster-bubble pickup-cluster-bubble--${size}"><span class="pickup-cluster-main">${label}</span>${subHtml}</div>`,
    iconSize: [dim, dim],
    iconAnchor: [dim / 2, dim / 2],
  })
}

function HungaryPickupMap() {
  const containerRef = useRef(null)
  const mapRef = useRef(null)

  useEffect(() => {
    const el = containerRef.current
    if (!el || mapRef.current) return

    const map = L.map(el, { scrollWheelZoom: false }).setView(HU_CENTER, 7)

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(map)

    for (const c of PICKUP_CLUSTERS) {
      L.marker([c.lat, c.lng], {
        icon: pickupClusterIcon(c.label, c.size, c.sub),
      }).addTo(map)
    }

    mapRef.current = map
    return () => {
      map.remove()
      mapRef.current = null
    }
  }, [])

  return (
    <div
      ref={containerRef}
      className="pickup-hu-map"
      role="img"
      aria-label="Átvételi helyek eloszlása Magyarországon (illusztráció)"
    />
  )
}

export default function App() {
  const [query, setQuery] = useState(DEMO_TRACKING_ID)
  const [promoPopupOpen, setPromoPopupOpen] = useState(false)
  const [navOpen, setNavOpen] = useState(false)

  useEffect(() => {
    const id = window.setTimeout(() => setPromoPopupOpen(true), 5000)
    return () => window.clearTimeout(id)
  }, [])

  useEffect(() => {
    if (!promoPopupOpen) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e) => {
      if (e.key === 'Escape') setPromoPopupOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [promoPopupOpen])

  useEffect(() => {
    if (!navOpen) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e) => {
      if (e.key === 'Escape') setNavOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [navOpen])

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 961px)')
    const closeNav = () => {
      if (mq.matches) setNavOpen(false)
    }
    mq.addEventListener('change', closeNav)
    return () => mq.removeEventListener('change', closeNav)
  }, [])

  const handleEnableLiveTracking = async () => {
    if (typeof window === 'undefined') return
    if (!('Notification' in window)) {
      window.open(LIVE_TRACKING_URL, '_blank', 'noopener,noreferrer')
      setPromoPopupOpen(false)
      return
    }
    if (Notification.permission === 'granted') {
      try {
        new Notification('Express One Hungary', {
          body: 'Az élő követés be van kapcsolva. Így értesítünk a csomagja státuszáról.',
          icon: faviconPng,
        })
      } catch {
        /* ignore */
      }
      setPromoPopupOpen(false)
      return
    }
    const permission = await Notification.requestPermission()
    if (permission === 'granted') {
      try {
        new Notification('Express One Hungary', {
          body: 'Köszönjük! Értesítünk, ha küldeménye státusza változik.',
          icon: faviconPng,
        })
      } catch {
        /* ignore */
      }
      setPromoPopupOpen(false)
    } else {
      window.open(LIVE_TRACKING_URL, '_blank', 'noopener,noreferrer')
      setPromoPopupOpen(false)
    }
  }

  return (
    <div className="app">
      <div className="top-bar">
        <div className="top-bar-inner">
          <a href="#ebox">eBOX</a>
          <a href="#kapcsolat">Kapcsolat</a>
          <a href="tel:+3618777400" className="top-bar-phone">
            +36 1 8 777 400
          </a>
          <div className="lang-switch">
            <a href="#en" className="lang-en">
              EN
            </a>
            <a href="#hu" className="lang-active">
              HU
            </a>
          </div>
        </div>
      </div>

      <header className="site-header">
        <div className="header-inner">
          <a href="https://expressone.hu" className="logo-link">
            <img
              src={logoSrc}
              alt="Express One"
              className="logo-img"
              decoding="async"
            />
          </a>
          <button
            type="button"
            className="nav-toggle"
            aria-expanded={navOpen}
            aria-controls="main-menu"
            onClick={() => setNavOpen((open) => !open)}
          >
            <span className="visually-hidden">
              {navOpen ? 'Menü bezárása' : 'Menü megnyitása'}
            </span>
            {navOpen ? (
              <svg className="nav-toggle-icon" viewBox="0 0 24 24" aria-hidden>
                <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
              </svg>
            ) : (
              <svg className="nav-toggle-icon" viewBox="0 0 24 24" aria-hidden>
                <path d="M3 6h18v2H3V6zm0 5h18v2H3v-2zm0 5h18v2H3v-2z" />
              </svg>
            )}
          </button>
          <div
            className={`nav-backdrop ${navOpen ? 'nav-backdrop--visible' : ''}`}
            aria-hidden
            onClick={() => setNavOpen(false)}
          />
          <nav
            id="main-menu"
            className={`main-nav ${navOpen ? 'main-nav--open' : ''}`}
            aria-label="Főmenü"
          >
            <a href="#rolunk" onClick={() => setNavOpen(false)}>
              Rólunk
            </a>
            <a
              href="#csomagkovetes"
              className="nav-active"
              onClick={() => setNavOpen(false)}
            >
              Csomagkövetés
            </a>
            <a href="#csomagfeladas" onClick={() => setNavOpen(false)}>
              Csomagfeladás
            </a>
            <a href="#szolgaltatasok" onClick={() => setNavOpen(false)}>
              Szolgáltatások
            </a>
            <a href="#uzleti" onClick={() => setNavOpen(false)}>
              Üzleti partnerek
            </a>
            <a href="#ajanlat" onClick={() => setNavOpen(false)}>
              Ajánlatkérés
            </a>
            <a href="#blog" onClick={() => setNavOpen(false)}>
              Blog
            </a>
          </nav>
        </div>
      </header>

      <section className="hero" aria-label="Csomagkövetés">
        <h1 className="hero-title">Csomagkövetés könnyen, valós időben!</h1>
      </section>

      <section className="track-band" aria-label="Keresés">
        <div className="track-band-inner">
          <div className="track-band-top">
            <h2 className="track-band-heading">Csomagkövetés</h2>
            <form
              className="track-search"
              onSubmit={(e) => {
                e.preventDefault()
              }}
            >
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="A csomagazonosító megadásával nyomon követheti bármely küldeményt"
                aria-label="Csomagazonosító"
              />
              <button type="submit">Keresés</button>
            </form>
          </div>
          <a className="track-band-help" href="#segitseg">
            <span className="track-band-help-icon" aria-hidden>
              ?
            </span>
            Segítségre van szüksége?
          </a>
        </div>
      </section>

      <div className="content-wrap">
        <div className="content-inner">
          <article className="track-card" aria-labelledby="track-heading">
            <div className="track-card-header">
              <div>
                <div className="track-label">Küldeményazonosító</div>
                <div id="track-heading" className="track-id">
                  {DEMO_TRACKING_ID}
                </div>
              </div>
              <a
                href={LIVE_TRACKING_URL}
                className="track-status-pill"
                target="_blank"
                rel="noopener noreferrer"
              >
                Csomag élő követése
              </a>
            </div>

            <div className="track-body">
              <div className="route-row">
                <div className="route-box">
                  <h3>Feladás helye (város)</h3>
                  <p className="route-city">Rotterdam</p>
                  <p className="route-country">Hollandia</p>
                </div>
                <div className="route-arrow" aria-hidden>
                  <ArrowIcon />
                </div>
                <div className="route-box">
                  <h3>Kézbesítés helye (város)</h3>
                  <p className="route-city">Budapest</p>
                  <p className="route-country">Magyarország</p>
                </div>
              </div>

              <div className="times-grid">
                <div className="time-block">
                  <h4>Várható érkezés (célország)</h4>
                  <p>2026. április 11., szombat</p>
                  <small>Időablak: 08:00 – 12:00 között</small>
                </div>
                <div className="time-block">
                  <h4>Tervezett kézbesítés</h4>
                  <p>2026. április 11., szombat</p>
                  <small>Időablak: 10:30 – 12:30 között</small>
                </div>
              </div>

              <div className="progress-section">
                <h3>Kézbesítési folyamat</h3>
                <div
                  className="progress-bar-outer"
                  role="progressbar"
                  aria-valuenow={72}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label="Teljesülés: 72%"
                >
                  <div className="progress-bar-fill" />
                </div>
                <div className="steps">
                  <div className="step step-done">
                    <div className="step-label">Feladva</div>
                  </div>
                  <div className="step step-done">
                    <div className="step-label">Export / tranzit</div>
                  </div>
                  <div className="step step-done">
                    <div className="step-label">Rendszerbe érkezett (HU)</div>
                  </div>
                  <div className="step step-current">
                    <div className="step-label">Kézbesítés előkészítve</div>
                  </div>
                  <div className="step">
                    <div className="step-label">Kézbesítve</div>
                  </div>
                </div>
              </div>
            </div>
          </article>

          <div className="info-grid">
            <div className="info-col">
              <h2>Csomaginformáció pillanatok alatt</h2>
              <p>
                Amennyiben gyors és releváns információt szeretne kapni csomagjáról,
                csomagkövetési szolgáltatásunk segítségével azonnal megteheti. Az
                azonosító megadásával nyomon követheti csomagját a feladás
                pillanatától a kézbesítésig — példánkban városi szinten
                (Rotterdam → Budapest), időablakokkal és folyamatlépésekkel.
              </p>
            </div>
            <div className="info-col">
              <h2>Értesüljön azonnal!</h2>
              <p>
                Ha feladáskor megadja az e-mail-címét és/vagy telefonszámát,
                értesítőinkkel lépésről lépésre tájékozódhat a küldemény útjáról.
                (Ez a mintaoldal csak megjelenést mutat be; éles értesítések nem
                futnak.)
              </p>
            </div>
          </div>
        </div>
      </div>

      <section className="pickup-map-banner" aria-labelledby="pickup-map-banner-title">
        <div className="pickup-map-banner-inner">
          <div className="pickup-map-copy">
            <h2 id="pickup-map-banner-title" className="pickup-map-title">
              Csomagpontok és csomagautomaták belföldön
            </h2>
            <p className="pickup-map-lead">
              Együttműködő partnereink révén több, mint 2300 átvételi hely áll rendelkezésükre.
            </p>
            <a
              href="https://expressone.hu/csomagpontok"
              className="pickup-map-cta"
              target="_blank"
              rel="noopener noreferrer"
            >
              Tovább
            </a>
          </div>
          <div className="pickup-map-panel">
            <HungaryPickupMap />
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="footer-social">
          <div className="footer-social-inner">
            <p>Közösségi felületeinken is elérhetők vagyunk!</p>
            <div className="social-row">
              <a href="#facebook" aria-label="Facebook">
                <IconFacebook />
              </a>
              <a href="#instagram" aria-label="Instagram">
                <IconInstagram />
              </a>
              <a href="#linkedin" aria-label="LinkedIn">
                <IconLinkedIn />
              </a>
            </div>
          </div>
        </div>

        <div className="footer-mid">
          <div className="footer-mid-grid">
            <div className="footer-mid-col">
              <h4>Kapcsolat</h4>
              <ul>
                <li>
                  <a href="tel:+3618777400">+36 1 8 777 400</a>
                </li>
                <li>
                  <a href="mailto:ugyfelszolgalat@expressone.hu">
                    ugyfelszolgalat@expressone.hu
                  </a>
                </li>
              </ul>
            </div>
            <div className="footer-mid-col">
              <h4>Általános</h4>
              <ul>
                <li>
                  <a href="#csomagpont">Csomagpont</a>
                </li>
                <li>
                  <a href="#letolthetok">Letölthető dokumentumok</a>
                </li>
                <li>
                  <a href="#gyik">GY.I.K.</a>
                </li>
                <li>
                  <a href="#csomagolas">Csomagolási útmutató</a>
                </li>
                <li>
                  <a href="#csomagfeladas">Csomagfeladás</a>
                </li>
                <li>
                  <a href="#blog">Blog</a>
                </li>
              </ul>
            </div>
            <div className="footer-mid-col">
              <h4>Vállalatunk</h4>
              <ul>
                <li>
                  <a href="#rolunk">Rólunk</a>
                </li>
                <li>
                  <a href="#kodex">Magatartási kódex</a>
                </li>
                <li>
                  <a href="#jogok">Emberi jogok nyilatkozat</a>
                </li>
                <li>
                  <a href="#karrier">Karrier</a>
                </li>
                <li>
                  <a href="#kapcsolat">Kapcsolat</a>
                </li>
                <li>
                  <a href="#ajanlat">Ajánlatkérés</a>
                </li>
              </ul>
            </div>
            <div className="footer-mid-col">
              <h4>Szolgáltatások</h4>
              <ul>
                <li>
                  <a href="#belfold">Belföldi áruszállítás</a>
                </li>
                <li>
                  <a href="#nemzetkozi">Nemzetközi áruszállítás</a>
                </li>
                <li>
                  <a href="#kiegeszito">Kiegészítő szolgáltatások</a>
                </li>
                <li>
                  <a href="#csomagfeladas">Csomagfeladás</a>
                </li>
                <li>
                  <a href="#uzleti">Üzleti partnerek</a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-bottom-top">
            <a href="https://expressone.hu" className="footer-brand">
              <img
                src={logoSrc}
                alt="Express One"
                className="logo-img logo-img--footer"
                decoding="async"
              />
            </a>
            <div className="social-row-footer">
              <a href="#facebook" aria-label="Facebook">
                <IconFacebook />
              </a>
              <a href="#instagram" aria-label="Instagram">
                <IconInstagram />
              </a>
              <a href="#linkedin" aria-label="LinkedIn">
                <IconLinkedIn />
              </a>
            </div>
          </div>
          <div className="footer-legal">
            <p>
              A jelen weboldalon közölt információkkal kapcsolatos szellemi és egyéb
              tulajdonjogok az Express One Hungary tulajdonát képezik.
            </p>
            <p>Minden jog fenntartva © {new Date().getFullYear()}</p>
            <div className="footer-legal-links">
              <a href="#aszf">ÁSZF</a>
              <a href="#adat">Adatkezelési tájékoztató</a>
            </div>
            <p className="footer-demo-note">
              Demó felület — nem a hivatalos Express One Hungary weboldal.
            </p>
          </div>
        </div>
      </footer>

      {promoPopupOpen ? (
        <div
          className="promo-popup-overlay"
          role="presentation"
          onClick={() => setPromoPopupOpen(false)}
        >
          <div
            className="promo-popup"
            role="dialog"
            aria-modal="true"
            aria-labelledby="promo-popup-title"
            aria-describedby="promo-popup-desc"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="promo-popup-close"
              aria-label="Bezárás"
              onClick={() => setPromoPopupOpen(false)}
            >
              <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
              </svg>
            </button>
            <h2 id="promo-popup-title" className="promo-popup-title">
              Élő csomagkövetés
            </h2>
            <p id="promo-popup-desc" className="promo-popup-text">
              Ne maradjon le egy lépésről sem: engedélyezze az{' '}
              <strong>élő követést</strong>, és azonnal értesítjük böngészőjében,
              ha csomagja halad a hálózaton — egy gyors engedély, sokkal nyugodtabb
              csomagkövetés.
            </p>
            <div className="promo-popup-actions">
              <button
                type="button"
                className="promo-popup-link promo-popup-link--primary promo-popup-link--cta"
                onClick={handleEnableLiveTracking}
              >
                Engedélyezem az élő követést
              </button>
            </div>
            <p className="promo-popup-footnote">
              Ha nem kér értesítést, továbbra is követheti csomagját a{' '}
              <a href={LIVE_TRACKING_URL} target="_blank" rel="noopener noreferrer">
                követési oldalon
              </a>
              .
            </p>
          </div>
        </div>
      ) : null}

      <button
        type="button"
        className="back-top"
        aria-label="Vissza a tetejére"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      >
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden>
          <path d="M7.41 15.41L12 10.83l4.59 4.58L18 9l-6-6-6 6z" />
        </svg>
      </button>
    </div>
  )
}
