import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Landmark,
  Users,
  FlaskConical,
  Zap,
  ShieldCheck,
  MapPin,
  ExternalLink,
  Cpu,
  Database,
  Palette,
} from 'lucide-react';
import { api } from '../../services/api';
import { logout } from '../../utils/auth';

/* ─── Global keyframe styles injected once ───────────────────── */
const STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');

  /* Atom orbit ring rotations */
  @keyframes orbitA {
    from { transform: rotate(0deg); }
    to   { transform: rotate(360deg); }
  }
  @keyframes orbitB {
    from { transform: rotate(-30deg); }
    to   { transform: rotate(330deg); }
  }
  @keyframes orbitC {
    from { transform: rotate(120deg); }
    to   { transform: rotate(480deg); }
  }

  /* Floating levitation */
  @keyframes floatY {
    0%,100% { transform: translateY(0px); }
    50%      { transform: translateY(-14px); }
  }
  @keyframes floatYReverse {
    0%,100% { transform: translateY(0px); }
    50%      { transform: translateY(14px); }
  }

  /* Crystal node pulse */
  @keyframes nodePulse {
    0%,100% { r: 8; opacity: 1; }
    50%      { r: 12; opacity: 0.6; }
  }

  /* Gradient text shimmer */
  @keyframes shimmer {
    0%   { background-position: -200% center; }
    100% { background-position: 200% center; }
  }

  /* Stagger fade-in from below */
  @keyframes fadeUp {
    from { opacity: 0; transform: translateY(28px); }
    to   { opacity: 1; transform: translateY(0); }
  }

  /* Particle drift */
  @keyframes drift1 {
    0%   { transform: translate(0,0) scale(1); opacity: 0.45; }
    50%  { transform: translate(30px,-50px) scale(1.2); opacity: 0.7; }
    100% { transform: translate(0,0) scale(1); opacity: 0.45; }
  }
  @keyframes drift2 {
    0%   { transform: translate(0,0) scale(1); opacity: 0.3; }
    50%  { transform: translate(-40px,30px) scale(0.8); opacity: 0.55; }
    100% { transform: translate(0,0) scale(1); opacity: 0.3; }
  }
  @keyframes drift3 {
    0%   { transform: translate(0,0); opacity: 0.25; }
    50%  { transform: translate(20px,40px); opacity: 0.5; }
    100% { transform: translate(0,0); opacity: 0.25; }
  }
  @keyframes waveDrift {
    0%,100% { d: path("M0,40 Q200,10 400,40 Q600,70 800,40 L800,100 L0,100 Z"); }
    50%      { d: path("M0,55 Q200,25 400,55 Q600,85 800,55 L800,100 L0,100 Z"); }
  }

  /* Card hover */
  .feat-card {
    transition: transform 0.25s ease, box-shadow 0.25s ease;
    cursor: default;
  }
  .feat-card:hover {
    transform: translateY(-6px);
    box-shadow: 0 12px 36px rgba(99,102,241,0.14) !important;
  }
  .feat-card:hover .feat-icon {
    transform: scale(1.15) rotate(-6deg);
    transition: transform 0.25s ease;
  }
  .feat-icon {
    transition: transform 0.25s ease;
  }

  /* Sign-up button pulse glow */
  @keyframes btnGlow {
    0%,100% { box-shadow: 0 2px 12px rgba(99,102,241,0.35); }
    50%      { box-shadow: 0 4px 24px rgba(99,102,241,0.65), 0 0 0 4px rgba(99,102,241,0.12); }
  }
  .signup-btn {
    animation: btnGlow 2.6s ease-in-out infinite;
    transition: opacity 0.2s, transform 0.2s !important;
  }
  .signup-btn:hover {
    opacity: 0.88 !important;
    transform: translateY(-2px) !important;
  }

  @media (max-width: 1024px) {
    .home-header {
      padding: 12px 24px 12px 68px !important;
    }
  }

  @media (max-width: 900px) {
    .hero-container {
      display: flex !important;
      flex-direction: column !important;
      padding: 32px 20px 24px !important;
      min-height: auto !important;
    }
    .hero-side {
      display: none !important;
    }
    .hero-center {
      padding: 0 8px !important;
      max-width: 100% !important;
    }
    .hero-title {
      font-size: 32px !important;
      word-break: break-word;
    }
    .hero-subtitle {
      font-size: 32px !important;
      word-break: break-word;
    }
    .features-grid {
      grid-template-columns: 1fr !important;
    }
    .bottom-two-col {
      grid-template-columns: 1fr !important;
    }
    .section-pad {
      padding-left: 20px !important;
      padding-right: 20px !important;
    }
  }

  @media (max-width: 640px) {
    .home-header {
      padding: 12px 14px 12px 62px !important;
    }
    .home-nav {
      gap: 4px !important;
      flex-wrap: wrap !important;
      justify-content: flex-end !important;
    }
    .home-welcome {
      padding: 6px 8px !important;
      font-size: 12.5px !important;
      max-width: 130px;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      display: inline-block !important;
    }
    .home-nav-link {
      padding: 7px 12px !important;
      font-size: 13px !important;
    }
    .hero-container {
      padding: 24px 16px 20px !important;
    }
    .hero-center {
      padding: 0 !important;
    }
    .hero-title,
    .hero-subtitle {
      font-size: clamp(24px, 7.2vw, 32px) !important;
    }
    .hero-desc {
      font-size: 14px !important;
    }
    .section-pad {
      padding-left: 16px !important;
      padding-right: 16px !important;
    }
    .feat-card {
      padding: 16px !important;
    }
    .supported-banner {
      padding: 24px 18px 28px !important;
      border-radius: 16px !important;
    }
    .supported-logos {
      display: grid !important;
      grid-template-columns: repeat(2, auto) !important;
      gap: 18px 26px !important;
      justify-content: center !important;
    }
    .supported-logo-item {
      width: 82px !important;
      height: 82px !important;
    }
    .supported-logo-qmd {
      font-size: 21px !important;
    }
    .info-card {
      padding: 20px 16px !important;
      border-radius: 16px !important;
    }
    .lab-image-box {
      height: 160px !important;
    }
    .team-cards-grid {
      grid-template-columns: 1fr !important;
    }
    .team-member-card {
      padding: 16px 14px !important;
    }
  }
`;

/* ─── Inline SVG icons ─────────────────────────────────────── */
const AtomNavIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="2"/>
    <ellipse cx="12" cy="12" rx="10" ry="4.5"/>
    <ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(60 12 12)"/>
    <ellipse cx="12" cy="12" rx="10" ry="4.5" transform="rotate(120 12 12)"/>
  </svg>
);

const GearIcon = () => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="3"/>
    <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>
  </svg>
);

const ChartIcon = () => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/>
    <polyline points="17 6 23 6 23 12"/>
  </svg>
);

const ShieldIcon = () => (
  <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
  </svg>
);

const BoltIcon = () => (
  <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor">
    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>
  </svg>
);

/* ─── Animated Atom (spinning orbits) ──────────────────────── */
const AtomIllustration = () => (
  <svg viewBox="0 0 220 220" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%', overflow: 'visible' }}>
    <defs>
      <radialGradient id="sphereGrad" cx="38%" cy="32%" r="60%">
        <stop offset="0%" stopColor="#c4b5fd"/>
        <stop offset="50%" stopColor="#818cf8"/>
        <stop offset="100%" stopColor="#4f46e5"/>
      </radialGradient>
      <radialGradient id="dotGrad" cx="30%" cy="30%" r="70%">
        <stop offset="0%" stopColor="#bae6fd"/>
        <stop offset="100%" stopColor="#38bdf8"/>
      </radialGradient>
      <filter id="glow">
        <feGaussianBlur stdDeviation="3" result="blur"/>
        <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
    </defs>

    {/* Orbit ring A — slow */}
    <g style={{ transformOrigin: '110px 110px', animation: 'orbitA 8s linear infinite' }}>
      <ellipse cx="110" cy="110" rx="95" ry="28" fill="none" stroke="url(#dotGrad)" strokeWidth="1.4" strokeDasharray="5 3" opacity="0.55"/>
      <circle cx="205" cy="110" r="6" fill="url(#dotGrad)" filter="url(#glow)"/>
    </g>

    {/* Orbit ring B — medium */}
    <g style={{ transformOrigin: '110px 110px', animation: 'orbitB 5.5s linear infinite' }}>
      <ellipse cx="110" cy="110" rx="95" ry="28" fill="none" stroke="url(#dotGrad)" strokeWidth="1.4" strokeDasharray="5 3" opacity="0.55" transform="rotate(60 110 110)"/>
      <circle cx="152" cy="28" r="5.5" fill="#a78bfa" filter="url(#glow)"/>
    </g>

    {/* Orbit ring C — fast */}
    <g style={{ transformOrigin: '110px 110px', animation: 'orbitC 4s linear infinite' }}>
      <ellipse cx="110" cy="110" rx="95" ry="28" fill="none" stroke="url(#dotGrad)" strokeWidth="1.4" strokeDasharray="5 3" opacity="0.55" transform="rotate(120 110 110)"/>
      <circle cx="15" cy="110" r="5" fill="#67e8f9" filter="url(#glow)"/>
    </g>

    {/* Central sphere */}
    <circle cx="110" cy="110" r="36" fill="url(#sphereGrad)" filter="url(#glow)"/>
    <circle cx="98" cy="98" r="10" fill="white" opacity="0.17"/>
  </svg>
);

/* ─── Animated Crystal (pulsing nodes) ─────────────────────── */
const CrystalIllustration = () => {
  const nodes = [
    [110,50,9,'nodeGrad',0],
    [50,110,8,'nodeGrad',300],
    [170,110,8,'nodeGrad',600],
    [110,170,8,'nodeGrad',900],
    [110,110,7,'nodeGrad2',1200],
    [20,75,6,'nodeGrad2',450],
    [200,75,6,'nodeGrad2',750],
    [110,20,6,'nodeGrad2',150],
    [80,200,5,'nodeGrad2',1050],
    [140,200,5,'nodeGrad2',1350],
  ];

  return (
    <svg viewBox="0 0 220 220" xmlns="http://www.w3.org/2000/svg" style={{ width: '100%', height: '100%', overflow: 'visible' }}>
      <defs>
        <radialGradient id="nodeGrad" cx="30%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#bae6fd"/>
          <stop offset="100%" stopColor="#38bdf8"/>
        </radialGradient>
        <radialGradient id="nodeGrad2" cx="30%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#c4b5fd"/>
          <stop offset="100%" stopColor="#818cf8"/>
        </radialGradient>
        <filter id="glow2">
          <feGaussianBlur stdDeviation="2.5" result="blur"/>
          <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
        </filter>
      </defs>

      {/* Edges */}
      {[
        [110,50,50,110],[110,50,170,110],[110,50,110,110],
        [50,110,110,170],[170,110,110,170],[110,110,110,170],
        [50,110,110,110],[170,110,110,110],
        [50,110,20,75],[170,110,200,75],
        [110,50,110,20],
        [110,170,80,200],[110,170,140,200],
      ].map(([x1,y1,x2,y2],i) => (
        <line key={i} x1={x1} y1={y1} x2={x2} y2={y2}
          stroke="rgba(99,179,237,0.40)" strokeWidth="1.4"/>
      ))}

      {/* Animated pulsing nodes */}
      {nodes.map(([cx,cy,r,grad,delay],i) => (
        <circle key={i} cx={cx} cy={cy} r={r}
          fill={`url(#${grad})`} filter="url(#glow2)"
          style={{
            transformOrigin: `${cx}px ${cy}px`,
            animation: `nodePulse 2.4s ease-in-out ${delay}ms infinite`,
          }}
        />
      ))}
    </svg>
  );
};

/* ─── Animated background particles ────────────────────────── */
const ParticleBackground = () => (
  <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', overflow: 'hidden', zIndex: 0 }}>
    {/* Soft blobs */}
    <div style={{
      position: 'absolute', top: -60, left: -60,
      width: 320, height: 320,
      background: 'radial-gradient(circle,rgba(99,102,241,0.13) 0%,transparent 70%)',
      borderRadius: '50%',
      animation: 'drift1 9s ease-in-out infinite',
    }}/>
    <div style={{
      position: 'absolute', top: 80, right: -40,
      width: 280, height: 280,
      background: 'radial-gradient(circle,rgba(56,189,248,0.12) 0%,transparent 70%)',
      borderRadius: '50%',
      animation: 'drift2 11s ease-in-out infinite',
    }}/>
    <div style={{
      position: 'absolute', bottom: -40, left: '45%',
      width: 200, height: 200,
      background: 'radial-gradient(circle,rgba(167,139,250,0.11) 0%,transparent 70%)',
      borderRadius: '50%',
      animation: 'drift3 13s ease-in-out infinite',
    }}/>

    {/* Floating dot particles */}
    {[
      { top:'12%', left:'18%', size:5, color:'rgba(99,102,241,0.4)', anim:'drift1 7s ease-in-out infinite' },
      { top:'28%', left:'72%', size:4, color:'rgba(56,189,248,0.45)', anim:'drift2 8s ease-in-out 1s infinite' },
      { top:'55%', left:'8%',  size:3, color:'rgba(167,139,250,0.5)', anim:'drift3 10s ease-in-out 2s infinite' },
      { top:'70%', left:'85%', size:4, color:'rgba(99,102,241,0.35)', anim:'drift1 9s ease-in-out 3s infinite' },
      { top:'42%', left:'92%', size:3, color:'rgba(56,189,248,0.4)', anim:'drift2 6s ease-in-out 0.5s infinite' },
      { top:'85%', left:'35%', size:5, color:'rgba(167,139,250,0.3)', anim:'drift3 12s ease-in-out 1.5s infinite' },
    ].map((p,i) => (
      <div key={i} style={{
        position: 'absolute',
        top: p.top, left: p.left,
        width: p.size, height: p.size,
        borderRadius: '50%',
        background: p.color,
        animation: p.anim,
      }}/>
    ))}


  </div>
);

/* ─── Dashboard preview ─────────────────────────────────────── */
const DashboardPreview = () => (
  <div style={{
    background: 'white',
    borderRadius: 16,
    padding: 16,
    boxShadow: '0 4px 24px rgba(99,120,255,0.10)',
    width: '100%',
    maxWidth: 400,
  }}>
    <div style={{ display:'flex', gap:6, marginBottom:12 }}>
      {['#f87171','#fbbf24','#34d399'].map(c => (
        <div key={c} style={{ width:8, height:8, borderRadius:'50%', background:c }}/>
      ))}
    </div>
    {[80,60,90,50,70].map((w,i) => (
      <div key={i} style={{ display:'flex', alignItems:'center', gap:8, marginBottom:8 }}>
        <div style={{ width:24, height:6, background:'#e2e8f0', borderRadius:4 }}/>
        <div style={{ flex:1, height:6, background:'#e2e8f0', borderRadius:4, maxWidth:`${w}%` }}/>
      </div>
    ))}
    <div style={{ display:'flex', gap:10, marginTop:14 }}>
      <div style={{ flex:1, background:'linear-gradient(135deg,#ede9fe,#dbeafe)', borderRadius:10, padding:'10px 8px', minHeight:90 }}>
        <svg viewBox="0 0 120 60" style={{ width:'100%', height:60 }}>
          <defs>
            <linearGradient id="ln1" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#818cf8"/>
              <stop offset="100%" stopColor="#38bdf8"/>
            </linearGradient>
            <linearGradient id="ln2" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#34d399"/>
              <stop offset="100%" stopColor="#06b6d4"/>
            </linearGradient>
          </defs>
          <polyline points="0,50 20,38 40,30 60,18 80,22 100,10 120,14"
            fill="none" stroke="url(#ln1)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
          <polyline points="0,55 20,48 40,44 60,36 80,40 100,28 120,32"
            fill="none" stroke="url(#ln2)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
      <div style={{ width:80, background:'linear-gradient(135deg,#ede9fe,#dbeafe)', borderRadius:10, padding:10, display:'flex', alignItems:'center', justifyContent:'center' }}>
        <svg viewBox="0 0 60 60" style={{ width:60, height:60 }}>
          <circle cx="30" cy="30" r="22" fill="none" stroke="#e2e8f0" strokeWidth="10"/>
          <circle cx="30" cy="30" r="22" fill="none" stroke="url(#dntG)" strokeWidth="10"
            strokeDasharray="85 53" strokeLinecap="round" transform="rotate(-90 30 30)"/>
          <defs>
            <linearGradient id="dntG" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#818cf8"/>
              <stop offset="100%" stopColor="#38bdf8"/>
            </linearGradient>
          </defs>
        </svg>
      </div>
    </div>
    <div style={{ display:'flex', gap:6, marginTop:12, alignItems:'center' }}>
      {['#818cf8','#38bdf8','#34d399','#fb923c'].map((c,i) => (
        <div key={i} style={{ width:24, height:24, borderRadius:'50%', background:c, border:'2px solid white' }}/>
      ))}
      <div style={{ marginLeft:'auto', height:6, width:60, background:'#e2e8f0', borderRadius:4 }}/>
    </div>
  </div>
);

/* ─── Team Member Avatar with Fallback ──────────────────────── */
const TeamAvatar = ({ src, name, bg, color }) => {
  const [imgFailed, setImgFailed] = useState(false);
  const initial = name ? name.charAt(0).toUpperCase() : '?';

  if (imgFailed) {
    return (
      <div style={{
        width: 86,
        height: 86,
        borderRadius: '50%',
        background: bg,
        color,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: 28,
        fontWeight: 700,
        border: '3px solid white',
        boxShadow: '0 4px 14px rgba(99,102,241,0.12)',
        marginBottom: 12,
      }}>
        {initial}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={name}
      onError={() => setImgFailed(true)}
      style={{
        width: 86,
        height: 86,
        borderRadius: '50%',
        objectFit: 'cover',
        border: '3px solid white',
        boxShadow: '0 4px 14px rgba(99,102,241,0.12)',
        marginBottom: 12,
        background: bg,
      }}
    />
  );
};

/* ─── Main Home Component ───────────────────────────────────── */
const Home = () => {
  const [visible, setVisible] = useState(false);
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Trigger stagger animation shortly after mount
    const t = setTimeout(() => setVisible(true), 80);
    
    // Check if user is logged in (do not redirect unauthenticated visitors away from Home)
    api.fetchMe({ skipAuthRedirect: true })
      .then((data) => {
        setUser(data);
      })
      .catch(() => {
        console.log("Not logged in");
      });

    return () => clearTimeout(t);
  }, []);

  const handleLogout = async () => {
    await logout(null, { redirect: false });
    setUser(null);
  };

  const fadeUpStyle = (delay) => ({
    opacity: visible ? 1 : 0,
    transform: visible ? 'translateY(0)' : 'translateY(28px)',
    transition: `opacity 0.7s ease ${delay}ms, transform 0.7s ease ${delay}ms`,
  });

  return (
    <>
      <style>{STYLES}</style>
      <div style={{
        minHeight: '100vh',
        fontFamily: "'Inter', system-ui, sans-serif",
        background: 'linear-gradient(160deg,#eef3ff 0%,#f0f7ff 40%,#e8f4fd 70%,#f5f0ff 100%)',
        overflowX: 'hidden',
        position: 'relative',
      }}>

        {/* ── NAVBAR ─────────────────────────────────────── */}
        <header className="home-header" style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'flex-end',
          padding: '14px 40px',
          background: 'rgba(255,255,255,0.72)',
          backdropFilter: 'blur(14px)',
          borderBottom: '1px solid rgba(200,215,255,0.35)',
          position: 'sticky',
          top: 0,
          zIndex: 100,
        }}>
          <nav className="home-nav" style={{ display:'flex', alignItems:'center', gap:8 }}>
            {user ? (
              <>
                <span className="home-welcome" style={{
                  padding:'8px 18px', fontSize:14, fontWeight:600,
                  color:'#111827', display: 'flex', alignItems: 'center'
                }}>
                  Welcome, {user.username || user.email || 'User'}
                </span>
                <Link to="/dashboard" className="home-nav-link" style={{
                  padding:'8px 18px', fontSize:14, fontWeight:500,
                  color:'#374151', textDecoration:'none', borderRadius:8,
                }}
                  onMouseEnter={e => e.target.style.background='rgba(99,102,241,0.07)'}
                  onMouseLeave={e => e.target.style.background='transparent'}
                >
                  Dashboard
                </Link>
                <button onClick={handleLogout} className="home-nav-link" style={{
                  padding:'8px 18px', fontSize:14, fontWeight:500,
                  color:'#dc2626', textDecoration:'none', borderRadius:8,
                  background: 'transparent', border: 'none', cursor: 'pointer'
                }}
                  onMouseEnter={e => e.target.style.background='rgba(220,38,38,0.07)'}
                  onMouseLeave={e => e.target.style.background='transparent'}
                >
                  Log Out
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="home-nav-link" style={{
                  padding:'8px 18px', fontSize:14, fontWeight:500,
                  color:'#374151', textDecoration:'none', borderRadius:8,
                }}
                  onMouseEnter={e => e.target.style.background='rgba(99,102,241,0.07)'}
                  onMouseLeave={e => e.target.style.background='transparent'}
                >
                  Log In
                </Link>
                <Link to="/signup" className="signup-btn home-nav-link" style={{
                  padding:'8px 22px', fontSize:14, fontWeight:600,
                  color:'white', textDecoration:'none', borderRadius:8,
                  background:'linear-gradient(135deg,#6366f1,#4f46e5)',
                  display:'inline-block',
                }}>
                  Sign Up
                </Link>
              </>
            )}
          </nav>
        </header>

        {/* ── HERO ───────────────────────────────────────── */}
        <section style={{ position:'relative', overflow:'hidden' }}>
          <ParticleBackground />

          <div className="hero-container" style={{
            position: 'relative',
            zIndex: 1,
            display: 'grid',
            gridTemplateColumns: '1fr auto 1fr',
            alignItems: 'center',
            padding: '44px 60px 32px',
            maxWidth: 1180,
            margin: '0 auto',
            minHeight: 310,
          }}>

            {/* Left — floating atom */}
            <div className="hero-side" style={{ display:'flex', justifyContent:'flex-start', alignItems:'center' }}>
              <div style={{
                width: 195, height: 195,
                animation: 'floatY 4.5s ease-in-out infinite',
              }}>
                <AtomIllustration />
              </div>
            </div>

            {/* Center — staggered text */}
            <div className="hero-center" style={{ textAlign:'center', maxWidth:560, padding:'0 24px' }}>
              {/* Headline line 1 */}
              <div style={fadeUpStyle(150)}>
                <span className="hero-title" style={{
                  display: 'block',
                  fontSize: 44,
                  fontWeight: 800,
                  color: '#111827',
                  letterSpacing: '-0.025em',
                  lineHeight: 1.15,
                }}>
                  Next Generation
                </span>
              </div>

              {/* Headline line 2 — shimmer gradient */}
              <div style={fadeUpStyle(280)}>
                <span className="hero-subtitle" style={{
                  display: 'block',
                  fontSize: 44,
                  fontWeight: 800,
                  letterSpacing: '-0.025em',
                  lineHeight: 1.15,
                  marginBottom: 14,
                  backgroundImage: 'linear-gradient(90deg,#4f46e5 0%,#38bdf8 45%,#6366f1 75%,#4f46e5 100%)',
                  backgroundSize: '200% auto',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  animation: 'shimmer 4s linear infinite',
                }}>
                  Bayesian-Optimization for Smarter Synthesis
                </span>
              </div>

              {/* Subtitle */}
              <div style={fadeUpStyle(420)}>
                <p className="hero-desc" style={{
                  fontSize: 15,
                  lineHeight: 1.6,
                  color: '#4b5563',
                  margin: '0 auto',
                  maxWidth: 460,
                }}>
                  AI-driven Experimental Optimization Platform utilizing Gaussian Process
                  Surrogate models and Active Learning to accelerate material discovery.
                </p>
              </div>
            </div>

            {/* Right — floating crystal */}
            <div className="hero-side" style={{ display:'flex', justifyContent:'flex-end', alignItems:'center' }}>
              <div style={{
                width: 195, height: 195,
                animation: 'floatYReverse 4.5s ease-in-out infinite',
              }}>
                <CrystalIllustration />
              </div>
            </div>
          </div>
        </section>

        {/* ── FEATURE CARDS (3 separate rounded pills) ───── */}
        <section className="section-pad" style={{
          maxWidth: 1120,
          margin: '0 auto',
          padding: '0 40px 26px',
          ...fadeUpStyle(520),
        }}>
          <div className="features-grid" style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 20,
          }}>
            {[
              {
                icon: <FlaskConical size={22} strokeWidth={2} />,
                title: 'Smarter Experiments',
                desc: 'AI suggests the most informative experiments.',
                iconBg: '#ede9fe',
                iconColor: '#6366f1',
              },
              {
                icon: <Zap size={22} strokeWidth={2} />,
                title: 'Faster Discoveries',
                desc: 'Active learning accelerates your research.',
                iconBg: '#e0f2fe',
                iconColor: '#0ea5e9',
              },
              {
                icon: <ShieldCheck size={22} strokeWidth={2} />,
                title: 'Reliable Insights',
                desc: 'Uncertainty quantification you can trust.',
                iconBg: '#dcfce7',
                iconColor: '#22c55e',
              },
            ].map(({ icon, title, desc, iconBg, iconColor }, i) => (
              <div key={i} className="feat-card" style={{
                background: 'white',
                borderRadius: 16,
                padding: '20px 22px',
                boxShadow: '0 6px 24px rgba(99,120,255,0.08), 0 1px 3px rgba(0,0,0,0.04)',
                border: '1px solid rgba(226,232,240,0.75)',
                display: 'flex',
                alignItems: 'center',
                gap: 14,
              }}>
                <div className="feat-icon" style={{
                  width: 46,
                  height: 46,
                  flexShrink: 0,
                  background: iconBg,
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: iconColor,
                }}>
                  {icon}
                </div>
                <div style={{ minWidth: 0 }}>
                  <p style={{ margin: '0 0 3px', fontWeight: 700, fontSize: 15, color: '#111827' }}>
                    {title}
                  </p>
                  <p style={{ margin: 0, fontSize: 12.5, color: '#6b7280', lineHeight: 1.45 }}>
                    {desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── SUPPORTED BY DARK BANNER ────────────────────── */}
        <section className="section-pad" style={{
          maxWidth: 1120,
          margin: '0 auto',
          padding: '0 40px 28px',
          ...fadeUpStyle(640),
        }}>
          <div className="supported-banner" style={{
            background: 'linear-gradient(135deg, #271b68 0%, #172554 55%, #0f172a 100%)',
            borderRadius: 20,
            padding: '28px 44px 36px',
            boxShadow: '0 14px 36px rgba(15,23,42,0.16)',
            overflow: 'hidden',
            position: 'relative',
          }}>
            {/* Subtle decorative network lines */}
            <svg viewBox="0 0 1100 220" preserveAspectRatio="none" style={{
              position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', opacity: 0.22,
            }}>
              <path d="M-40,170 Q140,80 280,190" fill="none" stroke="#818cf8" strokeWidth="1.2"/>
              <circle cx="95" cy="126" r="3" fill="#a78bfa"/>
              <path d="M840,190 Q960,40 1120,120" fill="none" stroke="#38bdf8" strokeWidth="1.2"/>
              <circle cx="965" cy="100" r="3" fill="#38bdf8"/>
            </svg>
            <div style={{
              position:'absolute', top:-50, left:-50,
              width:220, height:220,
              background:'radial-gradient(circle,rgba(124,58,237,0.28) 0%,transparent 70%)',
              borderRadius:'50%', pointerEvents:'none',
            }}/>
            <div style={{
              position:'absolute', bottom:-50, right:80,
              width:200, height:200,
              background:'radial-gradient(circle,rgba(56,189,248,0.18) 0%,transparent 70%)',
              borderRadius:'50%', pointerEvents:'none',
            }}/>

            <div style={{ position:'relative', zIndex:1, display:'flex', flexDirection:'column', alignItems:'center' }}>
              <h2 style={{
                margin:'0 0 24px', fontSize:21, fontWeight:700,
                color:'white', lineHeight:1.2, letterSpacing:'-0.01em', textAlign:'center'
              }}>
                Supported by
              </h2>

              <div className="supported-logos" style={{ display:'flex', flexDirection:'row', flexWrap:'wrap', justifyContent:'center', gap:'52px' }}>
                <div className="supported-logo-item" style={{ width:104, height:104, borderRadius:'50%', background:'white', display:'flex', alignItems:'center', justifyContent:'center', overflow:'hidden', boxShadow:'0 6px 20px rgba(0,0,0,0.24)' }}>
                  <img src="/NQM.png" alt="National Quantum Mission" style={{ width:'100%', height:'100%', objectFit:'contain', padding:'8px' }} />
                </div>

                <div className="supported-logo-item supported-logo-qmd" style={{ width:104, height:104, borderRadius:'50%', background:'white', display:'flex', alignItems:'center', justifyContent:'center', color:'#1e3a5f', fontWeight:800, fontSize:26, textAlign:'center', lineHeight:1, boxShadow:'0 6px 20px rgba(0,0,0,0.24)' }}>
                  QMD
                </div>

                <div className="supported-logo-item" style={{ width:104, height:104, borderRadius:'50%', background:'white', display:'flex', alignItems:'center', justifyContent:'center', overflow:'hidden', boxShadow:'0 6px 20px rgba(0,0,0,0.24)' }}>
                  <img src="/DST.png" alt="DST" style={{ width:'100%', height:'100%', objectFit:'contain', padding:'12px' }} />
                </div>

                <div className="supported-logo-item" style={{ width:104, height:104, borderRadius:'50%', background:'white', display:'flex', alignItems:'center', justifyContent:'center', overflow:'hidden', boxShadow:'0 6px 20px rgba(0,0,0,0.24)' }}>
                  <img src="/IIT.png" alt="IIT Bombay" style={{ width:'100%', height:'100%', objectFit:'contain', padding:'8px' }} />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── TEAM & LAB SECTION ────────────────────────────── */}
        <section className="section-pad" style={{
          maxWidth: 1120,
          margin: '0 auto',
          padding: '0 40px 64px',
          ...fadeUpStyle(740),
        }}>
          <div className="bottom-two-col" style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1.32fr)',
            gap: 24,
            alignItems: 'stretch',
          }}>
            {/* Research Laboratory Card */}
            <div className="info-card" style={{
              background: 'white',
              borderRadius: 20,
              padding: '26px 28px',
              boxShadow: '0 10px 30px rgba(15,23,42,0.05)',
              border: '1px solid #eef2f6',
              display: 'flex',
              flexDirection: 'column',
            }}>
              <div style={{ display:'flex', alignItems:'center', gap:14, marginBottom:18 }}>
                <div style={{ width:44, height:44, borderRadius:'50%', background:'#ede9fe', color:'#6366f1', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
                  <Landmark size={21} />
                </div>
                <h3 style={{ margin:0, fontSize:18, fontWeight:700, color:'#1e293b' }}>Research Laboratory</h3>
              </div>

              <div className="lab-image-box" style={{
                width: '100%',
                height: 184,
                borderRadius: 14,
                overflow: 'hidden',
                marginBottom: 18,
                background: 'linear-gradient(135deg, #eef2ff 0%, #e0f2fe 100%)',
                border: '1px solid #e2e8f0',
              }}>
                <img
                  src="/research-lab.jpg"
                  alt="Gopalan Rajaraman Lab"
                  style={{ width:'100%', height:'100%', objectFit:'cover', display:'block' }}
                  onError={e => { e.target.style.display = 'none'; }}
                />
              </div>

              <h4 style={{ margin:'0 0 8px 0', fontSize:16.5, fontWeight:700, color:'#4f46e5' }}>
                Gopalan Rajaraman Lab
              </h4>

              <div style={{ display:'flex', flexDirection:'column', gap:6, marginBottom:16 }}>
                <div style={{ display:'flex', alignItems:'center', gap:8, fontSize:13.5, color:'#475569' }}>
                  <FlaskConical size={14} color="#64748b" />
                  <span>Department of Chemistry</span>
                </div>
                <div style={{ display:'flex', alignItems:'center', gap:8, fontSize:13.5, color:'#475569' }}>
                  <MapPin size={14} color="#64748b" />
                  <span>Indian Institute of Technology Bombay</span>
                </div>
              </div>

              <div style={{ marginTop:'auto' }}>
                <span style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 6,
                  padding: '7px 14px',
                  borderRadius: 999,
                  background: '#eef2ff',
                  color: '#4f46e5',
                  fontSize: 12.5,
                  fontWeight: 600,
                  border: '1px solid rgba(99,102,241,0.16)',
                }}>
                  <ExternalLink size={13} />
                  Research Partner
                </span>
              </div>
            </div>

            {/* Development Team Card */}
            <div className="info-card" style={{
              background: 'white',
              borderRadius: 20,
              padding: '26px 28px',
              boxShadow: '0 10px 30px rgba(15,23,42,0.05)',
              border: '1px solid #eef2f6',
              display: 'flex',
              flexDirection: 'column',
            }}>
              <div style={{ display:'flex', alignItems:'center', gap:14, marginBottom:20 }}>
                <div style={{ width:44, height:44, borderRadius:'50%', background:'#ede9fe', color:'#6366f1', display:'flex', alignItems:'center', justifyContent:'center', flexShrink:0 }}>
                  <Users size={21} />
                </div>
                <div>
                  <h3 style={{ margin:0, fontSize:18, fontWeight:700, color:'#1e293b' }}>Development Team</h3>
                  <p style={{ margin:'2px 0 0', fontSize:13, color:'#64748b' }}>Meet the people behind the project</p>
                </div>
              </div>

              <div className="team-cards-grid" style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: 14,
                flex: 1,
              }}>
                {[
                  {
                    name: 'Khushboo Chaudhary',
                    role: 'Full-Stack Developer',
                    tag: 'AI/ML',
                    img: '/team-khushboo.jpg',
                    avatarBg: '#f5f3ff',
                    avatarColor: '#8b5cf6',
                    badgeBg: '#ede9fe',
                    badgeColor: '#4f46e5',
                    BadgeIcon: Cpu,
                  },
                  {
                    name: 'Raj Singh',
                    role: 'Full-Stack Developer',
                    tag: 'Backend',
                    img: '/team-raj.jpg',
                    avatarBg: '#eff6ff',
                    avatarColor: '#3b82f6',
                    badgeBg: '#dbeafe',
                    badgeColor: '#2563eb',
                    BadgeIcon: Database,
                  },
                  {
                    name: 'Bhavya',
                    role: 'Frontend Developer',
                    tag: 'UI/UX',
                    img: '/team-bhavya.jpg',
                    avatarBg: '#ecfdf5',
                    avatarColor: '#10b981',
                    badgeBg: '#dcfce7',
                    badgeColor: '#15803d',
                    BadgeIcon: Palette,
                  },
                ].map(({ name, role, tag, img, avatarBg, avatarColor, badgeBg, badgeColor, BadgeIcon }) => (
                  <div key={name} className="team-member-card" style={{
                    background: '#f8faff',
                    border: '1px solid #eef2ff',
                    borderRadius: 16,
                    padding: '20px 12px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    textAlign: 'center',
                  }}>
                    <TeamAvatar src={img} name={name} bg={avatarBg} color={avatarColor} />
                    <h4 style={{ margin:'0 0 4px', fontSize:13.5, fontWeight:700, color:'#1e293b', lineHeight:1.3 }}>
                      {name}
                    </h4>
                    <p style={{ margin:'0 0 14px', fontSize:12, color:'#64748b' }}>
                      {role}
                    </p>
                    <span style={{
                      marginTop: 'auto',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 5,
                      padding: '5px 12px',
                      borderRadius: 999,
                      background: badgeBg,
                      color: badgeColor,
                      fontSize: 11.5,
                      fontWeight: 600,
                    }}>
                      <BadgeIcon size={12} />
                      {tag}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

      </div>
    </>
  );
};

export default Home;
