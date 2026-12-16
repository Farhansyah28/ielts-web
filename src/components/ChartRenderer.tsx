'use client';

import { ChartSpec } from '@/lib/types';

const PALETTE = ['#d4a373', '#9d7ce0', '#68a37d', '#60a5fa', '#f472b6'];

export function ChartRenderer({ chart }: { chart: ChartSpec }) {
  if (!chart) return null;

  if (chart.kind === 'process') {
    const stages = chart.steps?.length ? chart.steps : chart.labels;
    if (!stages?.length) return null;
    return (
      <div className="ios-glass-soft rounded-2xl p-4">
        <h4 className="mb-3 text-sm font-semibold text-white">{chart.title}</h4>
        <div className="flex flex-wrap items-center gap-2">
          {stages.map((step, idx) => (
            <div key={idx} className="flex items-center gap-2">
              <div className="rounded-xl border border-[#d4a373]/35 bg-[#d4a373]/10 px-3 py-2 text-xs text-slate-100">
                <span className="mr-1.5 font-mono font-bold text-[#d4a373]">
                  {idx + 1}.
                </span>
                {step}
              </div>
              {idx < stages.length - 1 && (
                <span className="text-xs font-bold text-slate-400">→</span>
              )}
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (!chart.labels?.length || !chart.series?.length) return null;

  if (chart.kind === 'table') {
    return (
      <div className="ios-glass-soft rounded-2xl p-4">
        <div className="mb-3 flex items-center justify-between gap-2">
          <h4 className="text-sm font-semibold text-white">{chart.title}</h4>
          {chart.unit && (
            <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-xs text-slate-300">
              Unit: {chart.unit}
            </span>
          )}
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-200">
            <thead>
              <tr className="border-b border-white/15 text-slate-400">
                <th className="py-2 pr-3 font-medium">{chart.xLabel || 'Category'}</th>
                {chart.labels.map((lbl) => (
                  <th key={lbl} className="px-2 py-2 font-medium">
                    {lbl}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {chart.series.map((s) => (
                <tr key={s.name} className="border-b border-white/5">
                  <td className="py-2 pr-3 font-medium text-white">{s.name}</td>
                  {chart.labels.map((_, idx) => (
                    <td key={idx} className="px-2 py-2 font-mono">
                      {s.values[idx] ?? '-'}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  if (chart.kind === 'pie') {
    const firstSeries = chart.series[0];
    const total = firstSeries.values.reduce((a, b) => a + b, 0) || 1;
    const radius = 58;
    const circumference = 2 * Math.PI * radius;
    const slices = firstSeries.values.map((val, idx) => {
      const priorSum = firstSeries.values
        .slice(0, idx)
        .reduce((acc, v) => acc + v, 0);
      const frac = val / total;
      return {
        dash: frac * circumference,
        offset: -(priorSum / total) * circumference,
      };
    });

    return (
      <div className="ios-glass-soft rounded-2xl p-4">
        <h4 className="mb-3 text-sm font-semibold text-white">{chart.title}</h4>
        <div className="flex flex-col items-center gap-4 sm:flex-row">
          <svg viewBox="0 0 160 160" className="h-40 w-40 shrink-0 -rotate-90">
            {slices.map((slice, idx) => (
              <circle
                key={idx}
                cx="80"
                cy="80"
                r={radius}
                fill="transparent"
                stroke={PALETTE[idx % PALETTE.length]}
                strokeWidth="26"
                strokeDasharray={`${slice.dash} ${circumference}`}
                strokeDashoffset={slice.offset}
              />
            ))}
          </svg>
          <div className="grid w-full grid-cols-2 gap-2 text-xs">
            {chart.labels.map((lbl, idx) => {
              const val = firstSeries.values[idx] ?? 0;
              const pct = ((val / total) * 100).toFixed(1);
              return (
                <div key={lbl} className="flex items-center gap-2 rounded-xl bg-white/5 px-2.5 py-1.5">
                  <span
                    className="h-2.5 w-2.5 shrink-0 rounded-full"
                    style={{ backgroundColor: PALETTE[idx % PALETTE.length] }}
                  />
                  <span className="truncate text-slate-200">{lbl}</span>
                  <span className="ml-auto font-mono text-white">
                    {val}
                    {chart.unit === '%' ? '%' : ` (${pct}%)`}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  const allValues = chart.series.flatMap((s) => s.values);
  const rawMax = Math.max(...allValues, 10);
  const maxVal = Math.ceil(rawMax * 1.15);
  const width = 520;
  const height = 220;
  const padL = 42;
  const padR = 16;
  const padT = 16;
  const padB = 34;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;
  const count = chart.labels.length;

  return (
    <div className="ios-glass-soft rounded-2xl p-4">
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <h4 className="text-sm font-semibold text-white">{chart.title}</h4>
        {chart.yLabel && <span className="text-xs text-slate-400">{chart.yLabel}</span>}
      </div>

      <svg viewBox={`0 0 ${width} ${height}`} className="w-full overflow-visible">
        {[0, 0.25, 0.5, 0.75, 1].map((t) => {
          const y = padT + plotH * (1 - t);
          const tick = Math.round(maxVal * t);
          return (
            <g key={t}>
              <line
                x1={padL}
                y1={y}
                x2={width - padR}
                y2={y}
                stroke="var(--chart-grid)"
                strokeDasharray="3 3"
              />
              <text
                x={padL - 6}
                y={y + 4}
                textAnchor="end"
                className="fill-slate-400 text-[10px]"
              >
                {tick}
              </text>
            </g>
          );
        })}

        {chart.kind === 'bar' &&
          chart.labels.map((lbl, lIdx) => {
            const groupW = plotW / count;
            const barW = Math.min(26, (groupW * 0.72) / chart.series.length);
            const groupStart =
              padL + lIdx * groupW + (groupW - barW * chart.series.length) / 2;
            return (
              <g key={lbl}>
                {chart.series.map((s, sIdx) => {
                  const val = s.values[lIdx] ?? 0;
                  const barH = (val / maxVal) * plotH;
                  const x = groupStart + sIdx * barW;
                  const y = padT + plotH - barH;
                  const color = s.color || PALETTE[sIdx % PALETTE.length];
                  return (
                    <rect
                      key={s.name}
                      x={x}
                      y={y}
                      width={Math.max(4, barW - 2)}
                      height={Math.max(2, barH)}
                      rx={4}
                      fill={color}
                      opacity={0.9}
                    />
                  );
                })}
                <text
                  x={padL + lIdx * groupW + groupW / 2}
                  y={height - 10}
                  textAnchor="middle"
                  className="fill-slate-300 text-[10px]"
                >
                  {lbl}
                </text>
              </g>
            );
          })}

        {chart.kind === 'line' && (
          <>
            {chart.labels.map((lbl, idx) => {
              const x =
                count === 1 ? padL + plotW / 2 : padL + (idx / (count - 1)) * plotW;
              return (
                <text
                  key={lbl}
                  x={x}
                  y={height - 10}
                  textAnchor="middle"
                  className="fill-slate-300 text-[10px]"
                >
                  {lbl}
                </text>
              );
            })}
            {chart.series.map((s, sIdx) => {
              const color = s.color || PALETTE[sIdx % PALETTE.length];
              const points = chart.labels.map((_, idx) => {
                const x =
                  count === 1 ? padL + plotW / 2 : padL + (idx / (count - 1)) * plotW;
                const val = s.values[idx] ?? 0;
                const y = padT + plotH - (val / maxVal) * plotH;
                return { x, y, val };
              });
              const d = points
                .map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
                .join(' ');
              return (
                <g key={s.name}>
                  <path d={d} fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
                  {points.map((p, idx) => (
                    <circle key={idx} cx={p.x} cy={p.y} r="4" fill={color} stroke="var(--ed-slate)" strokeWidth="1.5" />
                  ))}
                </g>
              );
            })}
          </>
        )}
      </svg>

      <div className="mt-2 flex flex-wrap gap-3 text-xs">
        {chart.series.map((s, sIdx) => (
          <div key={s.name} className="flex items-center gap-1.5 text-slate-300">
            <span
              className="h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: s.color || PALETTE[sIdx % PALETTE.length] }}
            />
            <span>{s.name}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
