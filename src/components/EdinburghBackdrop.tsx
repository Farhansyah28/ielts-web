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
