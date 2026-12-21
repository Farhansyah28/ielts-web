const PETALS = [
  { left: '8%', delay: '0s', duration: '18s', size: 12, color: 'var(--ed-thistle)' },
  { left: '22%', delay: '-6s', duration: '22s', size: 10, color: 'var(--ed-sandstone)' },
  { left: '38%', delay: '-11s', duration: '19s', size: 13, color: 'var(--ed-thistle)' },
  { left: '54%', delay: '-3s', duration: '24s', size: 11, color: 'var(--ed-moss)' },
  { left: '72%', delay: '-9s', duration: '20s', size: 12, color: 'var(--ed-sandstone)' },
  { left: '88%', delay: '-14s', duration: '21s', size: 10, color: 'var(--ed-thistle)' },
];

export function EdinburghBackdrop() {
  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden transition-colors duration-200"
      style={{ backgroundColor: 'var(--ed-slate)' }}
    >
      {/* Firth of Forth atmosphere + Old Town sandstone glow */}
      <div
        className="absolute inset-0"
        style={{ background: 'var(--ed-sky-glow)' }}
      />

      {/* Subtle architectural stone hairline grid */}
      <div className="ed-stone-grid absolute inset-0 opacity-65" />

      {/* Gentle drifting botanical petals (GPU-composited, respects reduced-motion) */}
      {PETALS.map((p, idx) => (
        <svg
          key={idx}
          viewBox="0 0 24 24"
          aria-hidden="true"
          className="ed-petal absolute top-0"
          style={{
            left: p.left,
            width: p.size,
            height: p.size,
            animationDelay: p.delay,
            animationDuration: p.duration,
          }}
        >
          <path
            fill={p.color}
            d="M12 2C16 6 19 11 16 17C14 20 10 21 8 18C5 13 8 6 12 2Z"
          />
        </svg>
      ))}

      {/* Swaying botanical wildflowers on bottom corners */}
      <svg
        viewBox="0 0 120 160"
        aria-hidden="true"
        className="ed-sway absolute bottom-0 left-4 h-32 w-24 opacity-25 sm:h-40 sm:w-28"
      >
        <path
          d="M60 160 Q56 110 46 64 M56 118 Q36 96 24 84 M58 96 Q78 82 88 68"
          fill="none"
          stroke="var(--ed-moss)"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <circle cx="46" cy="58" r="9" fill="var(--ed-thistle)" />
        <circle cx="38" cy="54" r="6" fill="var(--ed-thistle)" opacity="0.75" />
        <circle cx="54" cy="54" r="6" fill="var(--ed-thistle)" opacity="0.75" />
        <circle cx="46" cy="58" r="3.5" fill="var(--ed-sandstone)" />
        <circle cx="22" cy="82" r="5" fill="var(--ed-sandstone)" opacity="0.85" />
        <circle cx="90" cy="66" r="5.5" fill="var(--ed-thistle)" opacity="0.8" />
      </svg>

      <svg
        viewBox="0 0 120 160"
        aria-hidden="true"
        className="ed-sway absolute bottom-0 right-4 h-28 w-20 opacity-20 sm:h-36 sm:w-24"
        style={{ animationDelay: '-3.5s' }}
      >
        <path
          d="M64 160 Q68 112 78 68 M66 116 Q86 98 96 86 M64 96 Q44 82 36 72"
          fill="none"
          stroke="var(--ed-moss)"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <circle cx="78" cy="62" r="8" fill="var(--ed-sandstone)" />
        <circle cx="71" cy="58" r="5.5" fill="var(--ed-sandstone)" opacity="0.75" />
        <circle cx="85" cy="58" r="5.5" fill="var(--ed-sandstone)" opacity="0.75" />
        <circle cx="78" cy="62" r="3" fill="var(--ed-thistle)" />
        <circle cx="97" cy="84" r="4.5" fill="var(--ed-thistle)" opacity="0.8" />
      </svg>

      {/* Layered Edinburgh Castle, Scott Monument & Arthur's Seat horizon */}
      <svg
        viewBox="0 0 1440 240"
        preserveAspectRatio="none"
        className="absolute bottom-0 left-0 h-44 w-full sm:h-56"
        style={{ opacity: 'var(--ed-silhouette-opacity)' }}
        aria-hidden="true"
      >
        <path
          style={{ fill: 'var(--ed-ridge-fill)' }}
          d="M0,240 L0,180 C180,170 320,192 490,175 C640,160 760,118 890,94 C965,80 1030,122 1140,145 C1260,168 1350,152 1440,162 L1440,240 Z"
        />
        <path
          style={{ fill: 'var(--ed-castle-fill)' }}
          d="M0,240 L0,186 L62,186 L62,160 L94,142 L126,160 L126,182 L175,182 L175,148 L210,130 L245,148 L245,176 L310,176 L325,105 L334,48 L343,105 L358,176 L418,176 L418,144 L452,144 L452,118 L480,118 L480,98 L538,98 L538,118 L572,118 L572,154 L638,154 L638,178 L720,178 L735,146 L760,146 L775,178 L860,178 L878,152 L912,152 L930,178 L1045,178 L1045,148 L1085,134 L1125,148 L1125,176 L1220,176 L1220,142 L1265,142 L1265,176 L1340,176 L1362,152 L1384,176 L1440,176 L1440,240 Z"
        />
      </svg>
    </div>
  );
}
