/**
 * Decorative SVG layer for the home hero (no external assets).
 */
function HeroDecoration() {
  return (
    <div className="hero-decoration" aria-hidden="true">
      <svg
        className="hero-decoration__svg"
        viewBox="0 0 1200 320"
        preserveAspectRatio="xMidYMax slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="heroBuildings" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="currentColor" stopOpacity="0.35" />
            <stop offset="50%" stopColor="currentColor" stopOpacity="0.2" />
            <stop offset="100%" stopColor="currentColor" stopOpacity="0.4" />
          </linearGradient>
          <linearGradient id="heroGlow" x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor="currentColor" stopOpacity="0.25" />
            <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
          </linearGradient>
        </defs>
        <ellipse cx="600" cy="380" rx="520" ry="180" fill="url(#heroGlow)" className="hero-decoration__glow" />
        <g fill="url(#heroBuildings)" className="hero-decoration__buildings">
          <rect x="40" y="120" width="72" height="200" rx="4" />
          <rect x="130" y="80" width="88" height="240" rx="4" />
          <rect x="235" y="140" width="64" height="180" rx="4" />
          <rect x="320" y="60" width="100" height="260" rx="4" />
          <rect x="440" y="100" width="76" height="220" rx="4" />
          <rect x="535" y="40" width="120" height="280" rx="6" />
          <rect x="675" y="110" width="90" height="210" rx="4" />
          <rect x="785" y="70" width="95" height="250" rx="4" />
          <rect x="898" y="130" width="70" height="190" rx="4" />
          <rect x="990" y="95" width="85" height="225" rx="4" />
          <rect x="1090" y="150" width="70" height="170" rx="4" />
        </g>
        <circle cx="200" cy="60" r="3" className="hero-decoration__star" />
        <circle cx="980" cy="45" r="2.5" className="hero-decoration__star" />
        <circle cx="850" cy="90" r="2" className="hero-decoration__star" />
        <circle cx="420" cy="35" r="2.5" className="hero-decoration__star" />
      </svg>
      <div className="hero-decoration__orb hero-decoration__orb--1" />
      <div className="hero-decoration__orb hero-decoration__orb--2" />
    </div>
  )
}

export default HeroDecoration
