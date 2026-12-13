import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  FlaskConical,
  Target,
  BarChart3,
  Cpu,
} from 'lucide-react';
import { api } from '../../services/api';
import { logout } from '../../utils/auth';

const STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');

  .home-root {
    min-height: 100vh;
    font-family: 'Plus Jakarta Sans', 'Inter', system-ui, -apple-system, sans-serif;
    background: #ffffff;
    color: #0D0B2E;
    overflow-x: hidden;
    position: relative;
  }

  /* Subtle floating animation (GPU transform only) */
  @keyframes atomFloat {
    0%, 100% { transform: translateY(0px); }
    50%      { transform: translateY(-10px); }
  }

  .atom-float {
    animation: atomFloat 5.5s ease-in-out infinite;
    will-change: transform;
  }

  .home-header {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    padding: 16px 48px;
    background: rgba(255, 255, 255, 0.88);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    border-bottom: 1px solid rgba(15, 23, 42, 0.06);
    position: sticky;
    top: 0;
    z-index: 100;
  }

  .home-nav {
    display: flex;
    align-items: center;
    gap: 10px;
  }

  .home-nav-link {
    padding: 8px 18px;
    font-size: 14px;
    font-weight: 600;
    color: #334155;
    text-decoration: none;
    border-radius: 999px;
    transition: background 0.18s ease, color 0.18s ease;
    background: transparent;
    border: none;
    cursor: pointer;
    font-family: inherit;
  }

  .home-nav-link:hover {
    background: #efecfb;
    color: #5D3EBC;
  }

  .home-nav-logout {
    color: #dc2626;
  }

  .home-nav-logout:hover {
    background: #fef2f2;
    color: #b91c1c;
  }

  .home-nav-signup {
    padding: 9px 22px;
    font-size: 14px;
    font-weight: 600;
    color: #ffffff;
    text-decoration: none;
    border-radius: 999px;
    background: linear-gradient(135deg, #6D5EF5 0%, #5D3EBC 100%);
    box-shadow: 0 6px 18px rgba(93, 62, 188, 0.25);
    transition: transform 0.18s ease, box-shadow 0.18s ease, opacity 0.18s ease;
  }

  .home-nav-signup:hover {
    transform: translateY(-1px);
    box-shadow: 0 8px 22px rgba(93, 62, 188, 0.34);
    opacity: 0.95;
  }

  .cta-primary {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    padding: 13px 28px;
    border-radius: 999px;
    background: linear-gradient(135deg, #6D5EF5 0%, #5D3EBC 100%);
    color: #ffffff;
    font-size: 14.5px;
    font-weight: 600;
    text-decoration: none;
    box-shadow: 0 10px 24px rgba(93, 62, 188, 0.28);
    transition: transform 0.2s ease, box-shadow 0.2s ease;
  }

  .cta-primary:hover {
    transform: translateY(-2px);
    box-shadow: 0 14px 30px rgba(93, 62, 188, 0.36);
  }

  /* Soft organic background accents */
  .hero-section {
    position: relative;
    overflow: hidden;
  }

  .hero-inner {
    max-width: 1080px;
    margin: 0 auto;
    padding: 48px clamp(20px, 3vw, 40px) 52px;
    display: grid;
    grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.85fr);
    align-items: center;
    gap: 24px;
    position: relative;
    z-index: 1;
  }

  .hero-blob {
    position: absolute;
    right: -120px;
    bottom: 10px;
    width: 560px;
    height: 360px;
    border-radius: 50%;
    background: radial-gradient(ellipse at center, rgba(109, 94, 245, 0.16) 0%, rgba(93, 62, 188, 0.08) 60%, transparent 100%);
    transform: rotate(-18deg);
    pointer-events: none;
    z-index: 0;
  }

  .hero-badge {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    padding: 6px 14px;
    border-radius: 999px;
    background: #efecfb;
    color: #5D3EBC;
    font-size: 12.5px;
    font-weight: 600;
    margin-bottom: 22px;
  }

  .hero-heading {
    margin: 0 0 18px;
    font-size: clamp(32px, 4vw, 46px);
    font-weight: 800;
    line-height: 1.09;
    letter-spacing: -0.032em;
    color: #0D0B2E;
  }

  .hero-heading-accent {
    color: #5D3EBC;
    display: block;
  }

  .hero-desc {
    margin: 0 0 28px;
    max-width: 440px;
    font-size: 15.5px;
    line-height: 1.6;
    color: #475569;
    font-weight: 400;
  }

  .hero-atom-wrap {
    display: flex;
    justify-content: center;
    align-items: center;
    min-width: 0;
  }

  .hero-atom-box {
    width: min(320px, 100%);
    max-width: 100%;
    aspect-ratio: 1 / 1;
  }

  /* Features row */
  .features-section {
    max-width: 1080px;
    margin: 0 auto;
    padding: 16px clamp(20px, 3vw, 40px) 60px;
  }

  .features-row {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 0;
    border-top: 1px solid #f1f2f7;
    padding-top: 28px;
  }

  .feature-item {
    display: flex;
    align-items: flex-start;
    gap: 14px;
    padding: 6px 20px;
    border-right: 1px solid #ebedf5;
    min-width: 0;
  }

  .feature-item:first-child {
    padding-left: 0;
  }

  .feature-item:last-child {
    border-right: none;
    padding-right: 0;
  }

  .feature-icon-box {
    width: 46px;
    height: 46px;
    border-radius: 12px;
    background: #efecfb;
    color: #5D3EBC;
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
  }

  .feature-title {
    margin: 0 0 5px;
    font-size: 15px;
    font-weight: 700;
    color: #0D0B2E;
    letter-spacing: -0.01em;
  }

  .feature-desc {
    margin: 0;
    font-size: 13.5px;
    line-height: 1.5;
    color: #64748b;
  }

  /* Research lab section */
  .lab-section {
    position: relative;
    overflow: hidden;
  }

  .lab-blob {
    position: absolute;
    left: -130px;
    top: 10px;
    width: 390px;
    height: 360px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(109, 94, 245, 0.14) 0%, rgba(93, 62, 188, 0.06) 65%, transparent 100%);
    pointer-events: none;
    z-index: 0;
  }

  .lab-inner {
    max-width: 1080px;
    margin: 0 auto;
    padding: 32px clamp(20px, 3vw, 40px) 72px;
    display: grid;
    grid-template-columns: minmax(0, 1.05fr) minmax(0, 0.95fr);
    align-items: center;
    gap: clamp(24px, 4vw, 48px);
    position: relative;
    z-index: 1;
  }

  .lab-photo-wrap {
    width: 100%;
    aspect-ratio: 16 / 10;
    border-radius: 20px;
    overflow: hidden;
    background: linear-gradient(135deg, #efecfb 0%, #e0e7ff 100%);
    box-shadow: 0 18px 42px rgba(13, 11, 46, 0.08);
    border: 1px solid rgba(226, 232, 240, 0.7);
  }

  .eyebrow {
    margin: 0 0 10px;
    font-size: 11.5px;
    font-weight: 700;
    letter-spacing: 0.09em;
    text-transform: uppercase;
    color: #5D3EBC;
  }

  .lab-heading {
    margin: 0 0 12px;
    font-size: clamp(24px, 2.8vw, 31px);
    font-weight: 800;
    letter-spacing: -0.025em;
    line-height: 1.2;
    color: #0D0B2E;
  }

  .accent-text {
    color: #5D3EBC;
  }

  .lab-sub {
    margin: 0 0 14px;
    font-size: 14.5px;
    font-weight: 600;
    color: #1e293b;
    line-height: 1.5;
  }

  .lab-desc {
    margin: 0 0 22px;
    font-size: 14px;
    line-height: 1.65;
    color: #64748b;
  }

  .partner-link {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-size: 14px;
    font-weight: 700;
    color: #5D3EBC;
  }

  /* Development Team section */
  .team-section {
    position: relative;
    overflow: hidden;
  }

  .team-blob {
    position: absolute;
    left: -140px;
    bottom: -160px;
    width: 340px;
    height: 300px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(109, 94, 245, 0.14) 0%, rgba(93, 62, 188, 0.05) 70%, transparent 100%);
    pointer-events: none;
    z-index: 0;
  }

  .team-inner {
    max-width: 1080px;
    margin: 0 auto;
    padding: 16px clamp(20px, 3vw, 40px) 80px;
    display: grid;
    grid-template-columns: minmax(0, 0.78fr) minmax(0, 1.22fr);
    align-items: center;
    gap: clamp(24px, 4vw, 44px);
    position: relative;
    z-index: 1;
  }

  .team-heading {
    margin: 0 0 12px;
    font-size: clamp(26px, 3vw, 34px);
    font-weight: 800;
    letter-spacing: -0.028em;
    line-height: 1.15;
    color: #0D0B2E;
  }

  .team-sub {
    margin: 0;
    font-size: 14.5px;
    color: #64748b;
    line-height: 1.5;
  }

  .team-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 20px;
  }

  .team-card {
    background: #ffffff;
    border: 1px solid #eef0f7;
    border-radius: 18px;
    overflow: hidden;
    box-shadow: 0 8px 26px rgba(15, 23, 42, 0.045);
    transition: transform 0.22s ease, box-shadow 0.22s ease;
  }

  .team-card:hover {
    transform: translateY(-4px);
    box-shadow: 0 14px 34px rgba(93, 62, 188, 0.12);
  }

  .team-card-media {
    width: 100%;
    aspect-ratio: 16 / 11;
    background: #efecfb;
    overflow: hidden;
    display: flex;
    align-items: center;
    justify-content: center;
  }

  .team-card-body {
    padding: 16px 18px 18px;
    text-align: left;
  }

  .team-name {
    margin: 0 0 6px;
    font-size: 16px;
    font-weight: 700;
    color: #0D0B2E;
    letter-spacing: -0.01em;
  }

  .team-role {
    display: inline-block;
    margin: 0 0 10px;
    padding: 3px 10px;
    border-radius: 999px;
    background: #efecfb;
    font-size: 11.5px;
    font-weight: 600;
    color: #5D3EBC;
  }

  .team-bio {
    margin: 0 0 12px;
    font-size: 12.5px;
    line-height: 1.5;
    color: #64748b;
  }

  .team-tags {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }

  .team-tag {
    padding: 3px 9px;
    border-radius: 6px;
    background: #f4f5fa;
    border: 1px solid #e6e8f2;
    font-size: 11px;
    font-weight: 600;
    color: #334155;
  }

  /* Responsive breakpoints */
  @media (max-width: 1024px) {
    .home-header {
      padding: 14px 24px 14px 68px;
    }
  }

  @media (max-width: 900px) {
    .hero-inner {
      grid-template-columns: 1fr;
      padding: 36px 24px 40px;
      text-align: center;
      gap: 24px;
    }
    .hero-desc {
      margin-left: auto;
      margin-right: auto;
    }
    .hero-atom-box {
      width: 240px;
    }
    .hero-blob {
      right: -80px;
      bottom: 0;
      width: 360px;
      height: 240px;
    }
    .features-section {
      padding: 10px 24px 48px;
    }
    .features-row {
      grid-template-columns: 1fr;
      gap: 18px;
      padding-top: 24px;
    }
    .feature-item {
      padding: 0 0 18px;
      border-right: none;
      border-bottom: 1px solid #ebedf5;
    }
    .feature-item:last-child {
      border-bottom: none;
      padding-bottom: 0;
    }
    .lab-inner {
      grid-template-columns: 1fr;
      padding: 24px 24px 56px;
      gap: 28px;
    }
    .team-inner {
      grid-template-columns: 1fr;
      padding: 12px 24px 64px;
      gap: 28px;
    }
  }

  @media (max-width: 640px) {
    .home-header {
      padding: 12px 14px 12px 62px;
    }
    .home-nav {
      gap: 6px;
      flex-wrap: wrap;
      justify-content: flex-end;
    }
    .home-welcome {
      font-size: 12.5px !important;
      max-width: 120px;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      padding: 6px 8px !important;
    }
    .home-nav-link,
    .home-nav-signup {
      padding: 7px 14px;
      font-size: 13px;
    }
    .hero-inner {
      padding: 28px 18px 30px;
    }
    .hero-atom-box {
      width: 205px;
    }
    .cta-primary {
      padding: 12px 24px;
      font-size: 14px;
    }
    .features-section {
      padding: 8px 18px 40px;
    }
    .lab-inner {
      padding: 20px 18px 46px;
    }
    .team-inner {
      padding: 8px 18px 54px;
    }
    .team-grid {
      grid-template-columns: 1fr;
      gap: 16px;
    }
  }
`;

/* ─── Clean 3D Purple Atom Illustration (matching mockup) ────── */
const AtomIllustration = () => (
  <svg
    viewBox="0 0 360 360"
    xmlns="http://www.w3.org/2000/svg"
    style={{ width: '100%', height: '100%', display: 'block' }}
    aria-hidden="true"
  >
    <defs>
      <radialGradient id="nucleus3d" cx="35%" cy="30%" r="68%">
        <stop offset="0%" stopColor="#c4b5fd" />
        <stop offset="30%" stopColor="#6D5EF5" />
        <stop offset="70%" stopColor="#5D3EBC" />
        <stop offset="100%" stopColor="#0D0B2E" />
      </radialGradient>
      <radialGradient id="electron3d" cx="35%" cy="30%" r="65%">
        <stop offset="0%" stopColor="#ddd6fe" />
        <stop offset="42%" stopColor="#6D5EF5" />
        <stop offset="100%" stopColor="#2e1a6b" />
      </radialGradient>
      <linearGradient id="ringStroke" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#a5b4fc" />
        <stop offset="50%" stopColor="#e2e8f0" />
        <stop offset="100%" stopColor="#94a3b8" />
      </linearGradient>
    </defs>

    {/* Subtle soft halo */}
    <ellipse
      cx="180"
      cy="180"
      rx="132"
      ry="58"
      fill="#efecfb"
      opacity="0.55"
      transform="rotate(-24 180 180)"
    />

    {/* Orbit rings */}
    <g transform="rotate(-22 180 180)">
      <ellipse cx="180" cy="180" rx="142" ry="50" fill="none" stroke="url(#ringStroke)" strokeWidth="4.5" />
    </g>
    <g transform="rotate(38 180 180)">
      <ellipse cx="180" cy="180" rx="142" ry="50" fill="none" stroke="url(#ringStroke)" strokeWidth="4.5" />
    </g>
    <g transform="rotate(98 180 180)">
      <ellipse cx="180" cy="180" rx="142" ry="50" fill="none" stroke="url(#ringStroke)" strokeWidth="4.5" />
    </g>

    {/* 3D Central Nucleus */}
    <circle cx="180" cy="180" r="46" fill="url(#nucleus3d)" />
    <ellipse cx="163" cy="161" rx="15" ry="10" fill="#ffffff" opacity="0.32" transform="rotate(-28 163 161)" />

    {/* 3D Electron spheres */}
    <g>
      <circle cx="195" cy="56" r="10.5" fill="url(#electron3d)" />
      <circle cx="191.5" cy="52.5" r="3" fill="#ffffff" opacity="0.45" />
    </g>
    <g>
      <circle cx="294" cy="148" r="9.5" fill="url(#electron3d)" />
      <circle cx="291" cy="144.8" r="2.6" fill="#ffffff" opacity="0.45" />
    </g>
    <g>
      <circle cx="80" cy="222" r="9.5" fill="url(#electron3d)" />
      <circle cx="77" cy="218.8" r="2.6" fill="#ffffff" opacity="0.45" />
    </g>
    <g>
      <circle cx="212" cy="285" r="10" fill="url(#electron3d)" />
      <circle cx="208.5" cy="281.5" r="2.8" fill="#ffffff" opacity="0.45" />
    </g>
  </svg>
);

/* ─── Team Portrait Card ────────────────────────────────────── */
const TeamCard = ({ name, role, bio, tags, img }) => {
  const [imgFailed, setImgFailed] = useState(false);
  const initial = name ? name.charAt(0).toUpperCase() : '?';

  return (
    <div className="team-card">
      <div className="team-card-media">
        {imgFailed ? (
          <div style={{
            width: 72,
            height: 72,
            borderRadius: '50%',
            background: '#ddd6fe',
            color: '#5D3EBC',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 28,
            fontWeight: 700,
          }}>
            {initial}
          </div>
        ) : (
          <img
            src={img}
            alt={name}
            loading="lazy"
            onError={() => setImgFailed(true)}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center top',
              display: 'block',
            }}
          />
        )}
      </div>
      <div className="team-card-body">
        <h4 className="team-name">{name}</h4>
        <span className="team-role">{role}</span>
        {bio && <p className="team-bio">{bio}</p>}
        {tags && tags.length > 0 && (
          <div className="team-tags">
            {tags.map((tag) => (
              <span key={tag} className="team-tag">{tag}</span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

/* ─── Main Home Component ───────────────────────────────────── */
const Home = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    api.fetchMe({ skipAuthRedirect: true })
      .then((data) => {
        setUser(data);
      })
      .catch(() => {
        // Guest visitor — keep clean unauthenticated view
      });
  }, []);

  const handleLogout = async () => {
    await logout(null, { redirect: false });
    setUser(null);
  };

  return (
    <>
      <style>{STYLES}</style>
      <div className="home-root">

        {/* ── NAVBAR ─────────────────────────────────────── */}
        <header className="home-header">
          <nav className="home-nav">
            {user ? (
              <>
                <span
                  className="home-welcome"
                  style={{
                    padding: '8px 14px',
                    fontSize: 14,
                    fontWeight: 600,
                    color: '#0D0B2E',
                  }}
                >
                  Welcome, {user.username || user.full_name || user.email || 'User'}
                </span>
                <Link to="/dashboard" className="home-nav-link">
                  Dashboard
                </Link>
                <button
                  type="button"
                  onClick={handleLogout}
                  className="home-nav-link home-nav-logout"
                >
                  Log Out
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="home-nav-link">
                  Log In
                </Link>
                <Link to="/signup" className="home-nav-signup">
                  Sign Up
                </Link>
              </>
            )}
          </nav>
        </header>

        {/* ── HERO ───────────────────────────────────────── */}
        <section className="hero-section">
          <div className="hero-blob" aria-hidden="true" />
          <div className="hero-inner">
            <div>
              <span className="hero-badge">
                <FlaskConical size={13} strokeWidth={2.2} />
                AI for Materials Discovery
              </span>

              <h1 className="hero-heading">
                Next Generation
                <span className="hero-heading-accent">Bayesian-Optimization</span>
                for Smarter Synthesis
              </h1>

              <p className="hero-desc">
                AI-driven experimental optimization to discover high-performance
                materials faster and with fewer experiments.
              </p>

              <Link to={user ? '/dashboard' : '/signup'} className="cta-primary">
                <span>Explore the Platform</span>
                <ArrowRight size={16} strokeWidth={2.3} />
              </Link>
            </div>

            <div className="hero-atom-wrap">
              <div className="hero-atom-box atom-float">
                <AtomIllustration />
              </div>
            </div>
          </div>
        </section>

        {/* ── FEATURES STRIP ─────────────────────────────── */}
        <section className="features-section">
          <div className="features-row">
            {[
              {
                icon: <Target size={20} strokeWidth={2} />,
                title: 'Fewer Experiments',
                desc: 'Find optimal conditions faster.',
              },
              {
                icon: <BarChart3 size={20} strokeWidth={2} />,
                title: 'Better Materials',
                desc: 'Lower PL FWHM for WS₂.',
              },
              {
                icon: <Cpu size={20} strokeWidth={2} />,
                title: 'AI-Powered',
                desc: 'Gaussian Process & Bayesian Optimization.',
              },
            ].map(({ icon, title, desc }) => (
              <div key={title} className="feature-item">
                <div className="feature-icon-box">{icon}</div>
                <div>
                  <h3 className="feature-title">{title}</h3>
                  <p className="feature-desc">{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── RESEARCH LABORATORY ────────────────────────── */}
        <section className="lab-section">
          <div className="lab-blob" aria-hidden="true" />
          <div className="lab-inner">
            <div className="lab-photo-wrap">
              <img
                src="/research-lab.jpg"
                alt="Gopalan Rajaraman Lab"
                loading="lazy"
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                onError={(e) => { e.target.style.display = 'none'; }}
              />
            </div>

            <div>
              <p className="eyebrow">Research Laboratory</p>
              <h2 className="lab-heading">
                Gopalan <span className="accent-text">Rajaraman</span> Lab
              </h2>
              <p className="lab-sub">
                Department of Chemistry, Indian Institute of Technology Bombay
              </p>
              <p className="lab-desc">
                Leading computational and experimental materials synthesis research,
                driving high-throughput discovery and quantum-mechanical modeling.
              </p>
              <span className="partner-link">
                <span>Research Partner</span>
                <ArrowRight size={15} strokeWidth={2.4} />
              </span>
            </div>
          </div>
        </section>

        {/* ── DEVELOPMENT TEAM ───────────────────────────── */}
        <section className="team-section">
          <div className="team-blob" aria-hidden="true" />
          <div className="team-inner">
            <div>
              <p className="eyebrow">Our Team</p>
              <h2 className="team-heading">
                Meet the
                <span className="hero-heading-accent">Development Team</span>
              </h2>
              <p className="team-sub">
                The people building the Quantum Materials AI platform.
              </p>
            </div>

            <div className="team-grid">
              <TeamCard
                name="Khushboo Chaudhary"
                role="Full-Stack Developer"
                bio="Platform architecture, API development, and AI/ML integration."
                tags={['React', 'FastAPI', 'Python', 'ML']}
                img="/team-khushboo.jpg"
              />
              <TeamCard
                name="Raj Singh"
                role="Full-Stack Developer"
                bio="PhD Research Scholar at IIT Bombay specializing in Computational Inorganic Chemistry. WISE Fellow ’24 - Friedrich Schiller University Jena Germany. FOSSEE Fellow ’23 - IIT Bombay."
                tags={['Python', 'FastAPI', 'MongoDB', 'GP']}
                img="/team-raj.jpg"
              />
            </div>
          </div>
        </section>

      </div>
    </>
  );
};

export default Home;
