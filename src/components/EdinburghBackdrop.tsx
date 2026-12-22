'use client';

import { useEffect, useState } from 'react';
import type { EdinburghWeatherKind, EdinburghWeatherPayload } from '@/app/api/weather/route';

const PETALS = [
  { left: '8%', delay: '0s', duration: '18s', size: 12, color: 'var(--ed-thistle)' },
  { left: '22%', delay: '-6s', duration: '22s', size: 10, color: 'var(--ed-sandstone)' },
  { left: '38%', delay: '-11s', duration: '19s', size: 13, color: 'var(--ed-thistle)' },
  { left: '54%', delay: '-3s', duration: '24s', size: 11, color: 'var(--ed-moss)' },
  { left: '72%', delay: '-9s', duration: '20s', size: 12, color: 'var(--ed-sandstone)' },
  { left: '88%', delay: '-14s', duration: '21s', size: 10, color: 'var(--ed-thistle)' },
];

const RAINDROPS = Array.from({ length: 34 }, (_, i) => ({
  left: `${(i * 2.9 + (i % 3)).toFixed(1)}%`,
  duration: `${(1.15 + (i % 5) * 0.18).toFixed(2)}s`,
  delay: `${(-0.3 * i).toFixed(2)}s`,
}));

const SNOWFLAKES = Array.from({ length: 26 }, (_, i) => ({
  left: `${(i * 3.8).toFixed(1)}%`,
  size: 4 + (i % 4) * 2,
  duration: `${(6.5 + (i % 5) * 1.4).toFixed(1)}s`,
  delay: `${(-0.9 * i).toFixed(1)}s`,
}));

const CLOUDS = Array.from({ length: 8 }, (_, i) => ({
  width: 240 + (i % 4) * 90,
  top: `${4 + (i % 5) * 13}%`,
  duration: `${22 + (i % 4) * 7}s`,
  delay: `${-4.5 * i}s`,
}));

const VALID_KINDS: EdinburghWeatherKind[] = ['clear', 'cloudy', 'fog', 'rain', 'snow', 'storm'];

function randomBoltPath(): { path: string; left: string; flip: number } {
  const left = `${(6 + Math.random() * 80).toFixed(0)}%`;
  const flip = Math.random() > 0.5 ? 1 : -1;
  const x1 = 30 + Math.random() * 40;
  const x2 = x1 + (Math.random() * 34 - 17);
  const x3 = x2 + (Math.random() * 34 - 17);
  const x4 = x3 + (Math.random() * 36 - 18);
  const path = `M${x1.toFixed(0)} 0 L${x2.toFixed(0)} 85 L${(x2 + 16).toFixed(0)} 85 L${x3.toFixed(0)} 170 L${(x3 + 14).toFixed(0)} 170 L${x4.toFixed(0)} 240`;
  return { path, left, flip };
}

interface EdinburghBackdropProps {
  onWeatherChange?: (weather: EdinburghWeatherPayload) => void;
}

export function EdinburghBackdrop({ onWeatherChange }: EdinburghBackdropProps) {
  const [condition, setCondition] = useState<EdinburghWeatherKind>('cloudy');
  const [boltA, setBoltA] = useState({
    path: 'M58 0 L34 92 L54 92 L28 188 L46 188 L22 240',
    left: '14%',
    flip: 1,
  });
  const [boltB, setBoltB] = useState({
    path: 'M44 0 L64 84 L46 84 L68 172 L50 172 L72 232',
    left: '74%',
    flip: 1,
  });

  useEffect(() => {
    let active = true;
    const params = new URLSearchParams(window.location.search);
    const override = params.get('weather') as EdinburghWeatherKind | null;
    if (override && VALID_KINDS.includes(override)) {
      const id = window.setTimeout(() => {
        if (!active) return;
        setCondition(override);
        onWeatherChange?.({ condition: override, label: `Sim: ${override}`, tempC: null, live: false });
      }, 0);
      return () => {
        active = false;
        window.clearTimeout(id);
      };
    }

    fetch('/api/weather')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: EdinburghWeatherPayload | null) => {
        if (!active || !data?.condition) return;
        setCondition(data.condition);
        onWeatherChange?.(data);
      })
      .catch(() => {
        // Keep calm cloudy fallback offline
      });

    return () => {
      active = false;
    };
  }, [onWeatherChange]);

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

      {/* Live / Simulated Edinburgh Weather Layers */}
      {condition === 'clear' && (
        <div className="ed-sun-glow absolute -right-20 -top-28 h-[480px] w-[480px] rounded-full" />
      )}

      {condition === 'cloudy' &&
        CLOUDS.map((c, idx) => (
          <div
            key={idx}
            className="ed-cloud absolute h-28 rounded-full"
            style={{
              width: c.width,
              top: c.top,
              animationDuration: c.duration,
              animationDelay: c.delay,
            }}
          />
        ))}

      {condition === 'fog' && (
        <>
          <div
            className="ed-fog-band absolute -left-1/4 bottom-44 h-64 w-[150%] rounded-full"
            style={{ animationDelay: '-3s' }}
          />
          <div className="ed-fog-band absolute -left-1/4 bottom-10 h-64 w-[150%] rounded-full" />
          <div
            className="ed-fog-band absolute -left-1/4 -bottom-10 h-64 w-[150%] rounded-full"
            style={{ animationDelay: '-8s' }}
          />
        </>
      )}

      {(condition === 'rain' || condition === 'storm') &&
        RAINDROPS.map((d, idx) => (
          <div
            key={idx}
            className={`absolute -top-12 ${
              condition === 'storm' ? 'ed-raindrop-storm h-12 w-[2px]' : 'ed-raindrop h-9 w-[1.5px]'
            }`}
            style={{
              left: d.left,
              animationDuration: condition === 'storm' ? '0.65s' : d.duration,
              animationDelay: d.delay,
            }}
          />
        ))}

      {condition === 'snow' &&
        SNOWFLAKES.map((s, idx) => (
          <div
            key={idx}
            className="ed-snowflake absolute -top-8 rounded-full"
            style={{
              left: s.left,
              width: s.size,
              height: s.size,
              animationDuration: s.duration,
              animationDelay: s.delay,
            }}
          />
        ))}

      {condition === 'storm' && (
        <>
          <div className="ed-storm-flash absolute inset-0" />
          <svg
            viewBox="0 0 100 240"
            className="ed-storm-bolt absolute top-0 h-64 w-24"
            style={{ left: boltA.left, transform: `scaleX(${boltA.flip})` }}
            onAnimationIteration={() => setBoltA(randomBoltPath())}
            aria-hidden="true"
          >
            <path
              d={boltA.path}
              fill="none"
              stroke="#fde68a"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <svg
            viewBox="0 0 100 240"
            className="ed-storm-bolt absolute top-0 h-64 w-24"
            style={{
              left: boltB.left,
              transform: `scaleX(${boltB.flip})`,
              animationDelay: '-2.2s',
            }}
            onAnimationIteration={() => setBoltB(randomBoltPath())}
            aria-hidden="true"
          >
            <path
              d={boltB.path}
              fill="none"
              stroke="#e9d5ff"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </>
      )}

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
