export default function FooterCyberWatermark() {
  return (
    <div className="home-footer-watermark" aria-hidden>
      <svg
        className="home-footer-watermark-svg"
        viewBox="0 0 720 480"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="xMidYMid meet"
      >
        {/* Soft concentric surveillance rings */}
        <g stroke="rgba(196,165,116,0.12)" strokeWidth="2" fill="none">
          <circle cx="360" cy="240" r="70" />
          <circle cx="360" cy="240" r="120" />
          <circle cx="360" cy="240" r="170" />
          <circle cx="360" cy="240" r="220" />
        </g>

        {/* Crosshair / targeting lines */}
        <g stroke="rgba(255,255,255,0.08)" strokeWidth="2">
          <line x1="360" y1="40" x2="360" y2="160" />
          <line x1="360" y1="320" x2="360" y2="440" />
          <line x1="80" y1="240" x2="220" y2="240" />
          <line x1="500" y1="240" x2="640" y2="240" />
        </g>

        {/* Corner HUD brackets */}
        <g stroke="rgba(255,255,255,0.1)" strokeWidth="3" fill="none" strokeLinecap="round">
          <path d="M140 120 H180 V160" />
          <path d="M580 120 H540 V160" />
          <path d="M140 360 H180 V320" />
          <path d="M580 360 H540 V320" />
        </g>

        {/* Circuit traces */}
        <g stroke="rgba(196,165,116,0.14)" strokeWidth="2" strokeLinecap="round" fill="none">
          <path d="M100 380 L180 380 L180 300 L260 300" />
          <path d="M620 100 L540 100 L540 180 L460 180" />
          <path d="M120 100 L200 100 L200 160" />
          <path d="M600 380 L520 380 L520 320" />
        </g>

        {/* Nodes */}
        <g fill="rgba(196,165,116,0.2)">
          <circle cx="180" cy="380" r="4" />
          <circle cx="260" cy="300" r="4" />
          <circle cx="540" cy="100" r="4" />
          <circle cx="460" cy="180" r="4" />
          <circle cx="200" cy="160" r="3.5" />
          <circle cx="520" cy="320" r="3.5" />
        </g>

        {/* Center camera lens motif */}
        <g>
          <circle cx="360" cy="240" r="42" stroke="rgba(255,255,255,0.12)" strokeWidth="3" fill="rgba(255,255,255,0.03)" />
          <circle cx="360" cy="240" r="24" stroke="rgba(196,165,116,0.22)" strokeWidth="2.5" fill="none" />
          <circle cx="360" cy="240" r="10" fill="rgba(196,165,116,0.18)" />
          <circle cx="352" cy="232" r="3" fill="rgba(255,255,255,0.2)" />
        </g>
      </svg>
    </div>
  );
}
