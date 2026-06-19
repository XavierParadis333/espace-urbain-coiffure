import React, { useEffect, useRef, useState } from "react";
import {
  Scissors,
  Palette,
  Sparkles,
  Phone,
  MapPin,
  Clock,
  Check,
  ArrowRight,
  Gem,
  Users,
  Heart,
} from "lucide-react";

const PHONE = "450-690-1444";
const PHONE_HREF = "tel:+14506901444";

type ImgProps = React.ImgHTMLAttributes<HTMLImageElement> & {
  eager?: boolean;
  wrapStyle?: React.CSSProperties;
};

function Img({ eager, className = "", wrapStyle, ...props }: ImgProps) {
  const [loaded, setLoaded] = useState(false);
  return (
    <span
      style={{
        position: "relative",
        display: "block",
        width: "100%",
        height: "100%",
        overflow: "hidden",
        background:
          "linear-gradient(135deg, #181c26 0%, #0f1117 60%, #1e2330 100%)",
        ...wrapStyle,
      }}
    >
      <img
        {...props}
        onLoad={() => setLoaded(true)}
        loading={eager ? "eager" : "lazy"}
        // @ts-expect-error fetchpriority is a valid HTML attribute
        fetchpriority={eager ? "high" : "auto"}
        className={className}
        style={{
          opacity: loaded ? 1 : 0,
          transition: "opacity 0.8s ease",
        }}
      />
    </span>
  );
}

export default function App() {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const onMove = (e: MouseEvent) => {
      const el = glowRef.current;
      if (el) el.style.transform = `translate(${e.clientX - 250}px, ${e.clientY - 250}px)`;
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <div className="site-wrapper">
      {/* CURSOR GLOW */}
      <div
        ref={glowRef}
        aria-hidden
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: 500,
          height: 500,
          borderRadius: "50%",
          pointerEvents: "none",
          zIndex: 1,
          background:
            "radial-gradient(circle, rgba(201,169,98,0.18) 0%, rgba(201,169,98,0) 70%)",
          filter: "blur(100px)",
        }}
      />

      {/* NAVBAR */}
      <header className="navbar">
        <div className="nav-inner">
          <a href="#top" className="nav-logo">
            <span className="logo-main">Espace Urbain</span>
            <span className="logo-accent">Coiffure</span>
          </a>
          <ul className="nav-links">
            <li><a href="#services" className="nav-link">Services</a></li>
            <li><a href="#atelier" className="nav-link">L'Atelier</a></li>
            <li><a href="#rdv" className="nav-link">Rendez-vous</a></li>
          </ul>
          <a href={PHONE_HREF} className="btn-nav-cta">
            <Phone size={14} strokeWidth={2} />
            {PHONE}
          </a>
        </div>
      </header>

      {/* HERO */}
      <section id="top" className="hero">
        <div className="hero-bg">
          <Img
            eager
            src="/images/hero.webp"
            alt="Intérieur du salon Espace Urbain Coiffure"
            className="hero-img"
          />
        </div>
        <div className="hero-overlay" />
        <div className="hero-content">
          <span className="hero-badge">
            <Scissors size={13} strokeWidth={2} />
            Saint-Bruno-de-Montarville
          </span>
          <h1 className="hero-title">
            L'art de la coiffure,
            <span className="hero-br" />
            <span className="hero-title-accent">en plein cœur urbain.</span>
          </h1>
          <p className="hero-sub">
            Un salon design au style industriel chic où stylistes et coloristes
            d'expérience subliment chaque tête — petits, grands, hommes et femmes.
          </p>
          <a href={PHONE_HREF} className="hero-phone">
            <Phone size={26} strokeWidth={1.5} />
            {PHONE}
          </a>
          <div className="hero-actions">
            <a href={PHONE_HREF} className="btn-primary">Prendre rendez-vous</a>
            <a href="#services" className="btn-ghost">
              Découvrir nos services <ArrowRight size={16} strokeWidth={1.8} />
            </a>
          </div>
        </div>
        <div className="hero-scroll-indicator"><div className="scroll-line" /></div>
      </section>

      {/* STATS BAND */}
      <div className="stats-band">
        <div className="stats-inner">
          <div className="stat-item">
            <div className="stat-number">5<span className="stat-plus">j</span></div>
            <div className="stat-label">Jours par semaine</div>
          </div>
          <div className="stat-divider" />
          <div className="stat-item">
            <div className="stat-number">4</div>
            <div className="stat-label">Soirées d'ouverture</div>
          </div>
          <div className="stat-divider" />
          <div className="stat-item">
            <div className="stat-number">Tous</div>
            <div className="stat-label">Âges bienvenus</div>
          </div>
          <div className="stat-divider" />
          <div className="stat-item">
            <div className="stat-number">∞</div>
            <div className="stat-label">Style sur mesure</div>
          </div>
        </div>
      </div>

      {/* SERVICES */}
      <section id="services" className="services-section">
        <div className="section-inner">
          <div className="section-header">
            <span className="section-eyebrow">Nos savoir-faire</span>
            <h2 className="section-title">
              Un soin signé, <span className="title-accent">pour chaque style.</span>
            </h2>
          </div>
          <div className="services-grid">
            {/* Service 1 */}
            <article className="service-card">
              <div className="service-img-wrap">
                <Img src="/images/service-1.webp" alt="Coupe et coiffage" className="service-img" />
                <div className="service-img-overlay" />
              </div>
              <div className="service-body">
                <div className="service-icon-wrap"><Scissors size={20} strokeWidth={1.5} /></div>
                <h3 className="service-title">Coupe & Coiffage</h3>
                <p className="service-desc">
                  Des coupes pensées sur mesure et des coiffages d'occasion, réalisés
                  par nos stylistes d'expérience.
                </p>
                <ul className="service-list">
                  <li><Check size={15} strokeWidth={2.2} /> Femmes, hommes & enfants</li>
                  <li><Check size={15} strokeWidth={2.2} /> Mises en plis & coiffages</li>
                  <li><Check size={15} strokeWidth={2.2} /> Conseil personnalisé</li>
                </ul>
                <a href={PHONE_HREF} className="service-link">
                  Réserver <ArrowRight size={14} strokeWidth={2} />
                </a>
              </div>
            </article>

            {/* Service 2 — featured */}
            <article className="service-card service-card--featured">
              <div className="service-img-wrap">
                <Img src="/images/service-2.webp" alt="Coloration et balayage" className="service-img" />
                <div className="service-img-overlay" />
              </div>
              <div className="service-body">
                <div className="service-icon-wrap service-icon-wrap--accent"><Palette size={20} strokeWidth={1.5} /></div>
                <h3 className="service-title">Coloration & Balayage</h3>
                <p className="service-desc">
                  Coloration, mèches, balayage et corrections de couleur réalisés par
                  nos coloristes pour un résultat lumineux et durable.
                </p>
                <ul className="service-list">
                  <li><Check size={15} strokeWidth={2.2} /> Balayage & ombré</li>
                  <li><Check size={15} strokeWidth={2.2} /> Mèches & coloration</li>
                  <li><Check size={15} strokeWidth={2.2} /> Correction de couleur</li>
                </ul>
                <a href={PHONE_HREF} className="service-link service-link--accent">
                  Réserver <ArrowRight size={14} strokeWidth={2} />
                </a>
              </div>
            </article>

            {/* Service 3 */}
            <article className="service-card">
              <div className="service-img-wrap">
                <Img src="/images/service-3.webp" alt="Traitements et maquillage" className="service-img" />
                <div className="service-img-overlay" />
              </div>
              <div className="service-body">
                <div className="service-icon-wrap"><Sparkles size={20} strokeWidth={1.5} /></div>
                <h3 className="service-title">Traitements & Maquillage</h3>
                <p className="service-desc">
                  Soins capillaires en profondeur, permanentes et maquillage
                  professionnel sur rendez-vous pour vos plus belles occasions.
                </p>
                <ul className="service-list">
                  <li><Check size={15} strokeWidth={2.2} /> Soins & traitements</li>
                  <li><Check size={15} strokeWidth={2.2} /> Permanentes</li>
                  <li><Check size={15} strokeWidth={2.2} /> Maquillage sur rendez-vous</li>
                </ul>
                <a href={PHONE_HREF} className="service-link">
                  Réserver <ArrowRight size={14} strokeWidth={2} />
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* WHY US / ATELIER */}
      <section id="atelier" className="why-section">
        <div className="why-inner">
          <div className="why-visual">
            <Img src="/images/editorial.webp" alt="L'atelier Espace Urbain Coiffure" className="why-img" wrapStyle={{ height: 560 }} />
            <div className="why-badge-float">
              <span className="why-badge-num">EU</span>
              <span className="why-badge-text">Style industriel<br />chic & familial</span>
            </div>
          </div>
          <div className="why-content">
            <span className="section-eyebrow">L'Atelier</span>
            <h2 className="section-title why-title">
              Un espace pensé comme un <span className="title-accent">atelier de création.</span>
            </h2>
            <p className="why-desc">
              Béton, métal et lumière chaude : au cœur de Saint-Bruno-de-Montarville,
              notre salon marie l'esthétique industrielle à la chaleur d'un accueil
              familial. Notre équipe prend le temps de comprendre votre style et d'y
              répondre avec précision, des plus jeunes aux aînés.
            </p>
            <div className="why-pillars">
              <div className="pillar">
                <div className="pillar-icon"><Gem size={18} strokeWidth={1.5} /></div>
                <div>
                  <div className="pillar-title">Stylistes & coloristes d'expérience</div>
                  <div className="pillar-desc">Un savoir-faire affûté au service de votre image.</div>
                </div>
              </div>
              <div className="pillar">
                <div className="pillar-icon"><Users size={18} strokeWidth={1.5} /></div>
                <div>
                  <div className="pillar-title">Pour toute la famille</div>
                  <div className="pillar-desc">Hommes, femmes, enfants et aînés, tous bienvenus.</div>
                </div>
              </div>
              <div className="pillar">
                <div className="pillar-icon"><Heart size={18} strokeWidth={1.5} /></div>
                <div>
                  <div className="pillar-title">Stationnement & certificats-cadeaux</div>
                  <div className="pillar-desc">Stationnement sur place et cartes-cadeaux disponibles.</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="rdv" className="cta-section">
        <div className="cta-bg">
          <Img src="/images/cta.webp" alt="" className="cta-img" />
        </div>
        <div className="cta-overlay" />
        <div className="cta-content">
          <span className="cta-offer-badge">
            <Sparkles size={14} strokeWidth={1.8} />
            <span><strong>Quatre soirées</strong> d'ouverture par semaine</span>
          </span>
          <h2 className="cta-title">
            Offrez-vous une visite à <span className="cta-title-accent">l'Espace Urbain.</span>
          </h2>
          <p className="cta-sub">
            Appelez-nous pour fixer votre rendez-vous — nous trouverons le créneau
            parfait, en journée comme en soirée.
          </p>
          <div className="cta-actions">
            <a href={PHONE_HREF} className="btn-cta-main">
              <Phone size={17} strokeWidth={2} />
              {PHONE}
            </a>
            <a href="#services" className="btn-cta-phone">Voir les services</a>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-inner">
          <div>
            <div className="footer-logo">
              <span className="logo-main">Espace Urbain</span>
              <span className="logo-accent">Coiffure</span>
            </div>
            <p className="footer-tagline">
              Salon de coiffure design au style industriel chic, pour toute la famille.
            </p>
            <div className="footer-contact">
              <a href={PHONE_HREF} className="footer-phone">
                <Phone size={16} strokeWidth={1.8} /> {PHONE}
              </a>
              <span className="footer-location">
                <MapPin size={14} strokeWidth={1.8} /> 1444 Rue Roberval, Saint-Bruno-de-Montarville, QC J3V 5J2
              </span>
              <span className="footer-hours">
                <Clock size={14} strokeWidth={1.8} /> Ouvert 5 jours / semaine · 4 soirées
              </span>
            </div>
          </div>

          <div>
            <h4 className="footer-heading">Services</h4>
            <ul className="footer-links">
              <li><a href="#services">Coupe & coiffage</a></li>
              <li><a href="#services">Coloration & balayage</a></li>
              <li><a href="#services">Traitements</a></li>
              <li><a href="#services">Maquillage</a></li>
            </ul>
          </div>

          <div>
            <h4 className="footer-heading">Salon</h4>
            <ul className="footer-links">
              <li><a href="#atelier">L'Atelier</a></li>
              <li><a href="#rdv">Rendez-vous</a></li>
              <li><a href={PHONE_HREF}>Nous joindre</a></li>
            </ul>
          </div>

          <div>
            <h4 className="footer-heading">Rendez-vous</h4>
            <ul className="footer-links">
              <li><a href={PHONE_HREF}>Réserver par téléphone</a></li>
              <li><a href="#rdv">Certificats-cadeaux</a></li>
              <li><a href="#rdv">Stationnement sur place</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Espace Urbain Coiffure</span>
          <div className="footer-legal">
            <span>Saint-Bruno-de-Montarville · Rive-Sud de Montréal</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
