'use client';

import { useEffect, useRef, useState } from 'react';
import { loadModuleDraft, saveModuleDraft } from '@/lib/storage';
import {
  ChevronLeft,
  ChevronRight,
  Eraser,
  FileText,
  Hand,
  Maximize2,
  Minimize2,
  Minus,
  Pencil,
  Plus,
  Trash2,
  Undo2,
  X,
} from 'lucide-react';

interface ScratchpadDrawerProps {
  testId: string;
}

interface ScratchpadDraft {
  pages: string[];
  notes: string;
}

const CANVAS_SIZE = 1200;
const CANVAS_DPR = 2;

const INK_COLORS = [
  { label: 'Slate Ink', value: '#171c24' },
  { label: 'Edinburgh Blue', value: '#255890' },
  { label: 'Sandstone Gold', value: '#9a5f22' },
];

/**
 * Floating iPad-friendly Scratchpad drawer with Apple Pencil canvas,
 * 2-finger pinch-to-zoom/pan, multi-page support, and quick text notes.
 */
export function ScratchpadDrawer({ testId }: ScratchpadDrawerProps) {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const [tab, setTab] = useState<'draw' | 'text'>('draw');
  const [tool, setTool] = useState<'pen' | 'eraser' | 'hand'>('pen');
  const [color, setColor] = useState(INK_COLORS[0].value);
  const [pencilOnly, setPencilOnly] = useState(false);

  const [pages, setPages] = useState<string[]>(['']);
  const [pageIdx, setPageIdx] = useState(0);
  const [notes, setNotes] = useState('');
  const [zoomPct, setZoomPct] = useState(100);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const viewportRef = useRef<HTMLDivElement | null>(null);

  const zoomRef = useRef(1);
  const panRef = useRef({ x: 0, y: 0 });
  const pointersRef = useRef<Map<number, { x: number; y: number }>>(new Map());
  const pinchDistRef = useRef(0);
  const pinchMidRef = useRef<{ x: number; y: number } | null>(null);
  const isDrawingRef = useRef(false);
  const lastPtRef = useRef<{ x: number; y: number } | null>(null);
  const midPtRef = useRef<{ x: number; y: number } | null>(null);
  const historyRef = useRef<string[]>([]);

  useEffect(() => {
    const id = window.setTimeout(() => {
      const saved = loadModuleDraft<ScratchpadDraft>('listening_notes', testId);
      setPages(saved?.pages?.length ? saved.pages : ['']);
      setPageIdx(0);
      setNotes(saved?.notes || '');
      historyRef.current = [];
    }, 0);
    return () => window.clearTimeout(id);
  }, [testId]);

  const persistDraft = (nextPages: string[], nextNotes: string) => {
    const hasContent = nextNotes.trim().length > 0 || nextPages.some((p) => p.length > 0);
    saveModuleDraft(
      'listening_notes',
      testId,
      hasContent ? { pages: nextPages, notes: nextNotes } : null
    );
  };

  const drawDataUrl = (dataUrl: string) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.globalCompositeOperation = 'source-over';
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (!dataUrl) return;
    const img = new Image();
    img.onload = () => {
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.globalCompositeOperation = 'source-over';
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    };
    img.src = dataUrl;
  };

  useEffect(() => {
    if (!open || tab !== 'draw') return;
    const id = window.requestAnimationFrame(() => {
      drawDataUrl(pages[pageIdx] || '');
    });
    return () => window.cancelAnimationFrame(id);
  }, [open, tab, pageIdx, pages]);

  const applyTransform = () => {
    const stage = stageRef.current;
    if (!stage) return;
    stage.style.transform = `translate(${panRef.current.x}px, ${panRef.current.y}px) scale(${zoomRef.current})`;
    setZoomPct(Math.round(zoomRef.current * 100));
  };

  const changeZoom = (delta: number) => {
    zoomRef.current = Math.min(3, Math.max(0.6, Number((zoomRef.current + delta).toFixed(2))));
    applyTransform();
  };

  const resetView = () => {
    zoomRef.current = 1;
    panRef.current = { x: 0, y: 0 };
    applyTransform();
  };

  const snapshotCurrentPage = (): string[] => {
    const canvas = canvasRef.current;
    if (!canvas) return pages;
    const next = [...pages];
    next[pageIdx] = canvas.toDataURL();
    setPages(next);
    return next;
  };

  const handleSwitchPage = (delta: number) => {
    const nextIdx = pageIdx + delta;
    if (nextIdx < 0 || nextIdx >= pages.length) return;
    const updated = snapshotCurrentPage();
    persistDraft(updated, notes);
    historyRef.current = [];
    setPageIdx(nextIdx);
  };

  const handleAddPage = () => {
    const updated = [...snapshotCurrentPage(), ''];
    setPages(updated);
    persistDraft(updated, notes);
    historyRef.current = [];
    setPageIdx(updated.length - 1);
  };

  const handleUndo = () => {
    const last = historyRef.current.pop();
    if (last === undefined) return;
    drawDataUrl(last);
    const next = [...pages];
    next[pageIdx] = last;
    setPages(next);
    persistDraft(next, notes);
  };

  const handleClear = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    historyRef.current.push(canvas.toDataURL());
    if (historyRef.current.length > 15) historyRef.current.shift();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    const next = [...pages];
    next[pageIdx] = '';
    setPages(next);
    persistDraft(next, notes);
  };

  const twoFingerStats = () => {
    const [a, b] = Array.from(pointersRef.current.values());
    const dist = Math.hypot(b.x - a.x, b.y - a.y);
    const mid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
    return { dist, mid };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    const vp = viewportRef.current;
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    if (!vp || !stage || !canvas) return;

    vp.setPointerCapture(e.pointerId);
    pointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (pointersRef.current.size === 2) {
      isDrawingRef.current = false;
      const { dist, mid } = twoFingerStats();
      pinchDistRef.current = dist;
      pinchMidRef.current = mid;
      return;
    }
    if (pointersRef.current.size > 2) return;

    const isPan = tool === 'hand' || (pencilOnly && e.pointerType !== 'pen');
    if (isPan) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    historyRef.current.push(canvas.toDataURL());
    if (historyRef.current.length > 15) historyRef.current.shift();

    isDrawingRef.current = true;
    const r = stage.getBoundingClientRect();
    const x = (e.clientX - r.left) / zoomRef.current;
    const y = (e.clientY - r.top) / zoomRef.current;
    lastPtRef.current = { x, y };
    midPtRef.current = { x, y };

    const width = tool === 'eraser' ? 20 : e.pressure > 0 ? 1.5 + e.pressure * 2.1 : 2.3;
    ctx.setTransform(CANVAS_DPR, 0, 0, CANVAS_DPR, 0, 0);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.globalCompositeOperation = tool === 'eraser' ? 'destination-out' : 'source-over';
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, width / 2, 0, Math.PI * 2);
    ctx.fill();
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!pointersRef.current.has(e.pointerId)) return;
    const prev = pointersRef.current.get(e.pointerId)!;
    pointersRef.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

    if (pointersRef.current.size === 2 && pinchMidRef.current && viewportRef.current) {
      const { dist, mid } = twoFingerStats();
      const factor = pinchDistRef.current > 0 ? dist / pinchDistRef.current : 1;
      const nextZoom = Math.min(3, Math.max(0.6, zoomRef.current * factor));
      const vRect = viewportRef.current.getBoundingClientRect();
      const cx = mid.x - vRect.left;
      const cy = mid.y - vRect.top;
      panRef.current = {
        x: cx - ((cx - panRef.current.x) / zoomRef.current) * nextZoom + (mid.x - pinchMidRef.current.x),
        y: cy - ((cy - panRef.current.y) / zoomRef.current) * nextZoom + (mid.y - pinchMidRef.current.y),
      };
      zoomRef.current = nextZoom;
      pinchDistRef.current = dist;
      pinchMidRef.current = mid;
      applyTransform();
      return;
    }

    if (pointersRef.current.size === 1) {
      const isPan = tool === 'hand' || (pencilOnly && e.pointerType !== 'pen');
      if (isPan) {
        panRef.current = {
          x: panRef.current.x + (e.clientX - prev.x),
          y: panRef.current.y + (e.clientY - prev.y),
        };
        applyTransform();
        return;
      }
      if (!isDrawingRef.current || !stageRef.current || !canvasRef.current) return;
      const ctx = canvasRef.current.getContext('2d');
      if (!ctx || !lastPtRef.current || !midPtRef.current) return;

      const r = stageRef.current.getBoundingClientRect();
      const coalesced = e.nativeEvent.getCoalescedEvents?.();
      const events = coalesced && coalesced.length > 0 ? coalesced : [e.nativeEvent];

      ctx.setTransform(CANVAS_DPR, 0, 0, CANVAS_DPR, 0, 0);
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.globalCompositeOperation = tool === 'eraser' ? 'destination-out' : 'source-over';
      ctx.strokeStyle = color;

      for (const ev of events) {
        const pt = {
          x: (ev.clientX - r.left) / zoomRef.current,
          y: (ev.clientY - r.top) / zoomRef.current,
        };
        const nextMid = {
          x: (lastPtRef.current.x + pt.x) / 2,
          y: (lastPtRef.current.y + pt.y) / 2,
        };
        ctx.lineWidth = tool === 'eraser' ? 20 : ev.pressure > 0 ? 1.5 + ev.pressure * 2.1 : 2.3;
        ctx.beginPath();
        ctx.moveTo(midPtRef.current.x, midPtRef.current.y);
        ctx.quadraticCurveTo(lastPtRef.current.x, lastPtRef.current.y, nextMid.x, nextMid.y);
        ctx.stroke();
        lastPtRef.current = pt;
        midPtRef.current = nextMid;
      }
    }
  };

  const handlePointerEnd = (e: React.PointerEvent<HTMLDivElement>) => {
    pointersRef.current.delete(e.pointerId);
    if (pointersRef.current.size < 2) {
      pinchDistRef.current = 0;
      pinchMidRef.current = null;
    }
    if (pointersRef.current.size === 0 && isDrawingRef.current) {
      const ctx = canvasRef.current?.getContext('2d');
      if (
        ctx &&
        lastPtRef.current &&
        midPtRef.current &&
        (lastPtRef.current.x !== midPtRef.current.x || lastPtRef.current.y !== midPtRef.current.y)
      ) {
        ctx.setTransform(CANVAS_DPR, 0, 0, CANVAS_DPR, 0, 0);
        ctx.beginPath();
        ctx.moveTo(midPtRef.current.x, midPtRef.current.y);
        ctx.lineTo(lastPtRef.current.x, lastPtRef.current.y);
        ctx.stroke();
      }
      isDrawingRef.current = false;
      lastPtRef.current = null;
      midPtRef.current = null;
      const updated = snapshotCurrentPage();
      persistDraft(updated, notes);
    }
  };

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full border border-[#d4a574]/45 bg-[#171c24] px-4 py-3 text-xs font-semibold text-[#f7f4ed] shadow-xl transition hover:brightness-110"
        aria-label="Open Scratchpad"
      >
        <Pencil className="h-4 w-4 text-[#d4a574]" />
        <span>Scratchpad</span>
      </button>
    );
  }

  return (
    <div
      className={`ios-glass fixed bottom-3 left-3 right-3 z-50 flex flex-col rounded-3xl p-3 shadow-2xl transition-all sm:p-4 ${
        expanded ? 'h-[78dvh]' : 'h-[46dvh]'
      }`}
    >
      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setTab('draw')}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
              tab === 'draw' ? 'bg-[#88b4e6] text-[#0d1117]' : 'bg-white/10 text-slate-300'
            }`}
          >
            <Pencil className="h-3.5 w-3.5" />
            Draw
          </button>
          <button
            type="button"
            onClick={() => {
              if (tab === 'draw') {
                const updated = snapshotCurrentPage();
                persistDraft(updated, notes);
              }
              setTab('text');
            }}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
              tab === 'text' ? 'bg-[#88b4e6] text-[#0d1117]' : 'bg-white/10 text-slate-300'
            }`}
          >
            <FileText className="h-3.5 w-3.5" />
            Text
          </button>

          {tab === 'draw' && (
            <>
              <span className="mx-1 h-4 w-px bg-white/15" />
              <button
                type="button"
                onClick={() => setTool('pen')}
                className={`inline-flex items-center gap-1 rounded-xl px-2.5 py-1.5 text-xs font-semibold ${
                  tool === 'pen' ? 'bg-[#d4a574] text-[#0d1117]' : 'bg-white/10 text-slate-300'
                }`}
                aria-label="Pen tool"
              >
                <Pencil className="h-3 w-3" />
                Pen
              </button>
              <button
                type="button"
                onClick={() => setTool('eraser')}
                className={`inline-flex items-center gap-1 rounded-xl px-2.5 py-1.5 text-xs font-semibold ${
                  tool === 'eraser' ? 'bg-[#d4a574] text-[#0d1117]' : 'bg-white/10 text-slate-300'
                }`}
                aria-label="Eraser tool"
              >
                <Eraser className="h-3 w-3" />
                Eraser
              </button>
              <button
                type="button"
                onClick={() => setTool('hand')}
                className={`inline-flex items-center gap-1 rounded-xl px-2.5 py-1.5 text-xs font-semibold ${
                  tool === 'hand' ? 'bg-[#d4a574] text-[#0d1117]' : 'bg-white/10 text-slate-300'
                }`}
                aria-label="Pan canvas"
              >
                <Hand className="h-3 w-3" />
                Pan
              </button>
              <div className="ml-1 flex items-center gap-1.5">
                {INK_COLORS.map((swatch) => (
                  <button
                    key={swatch.value}
                    type="button"
                    aria-label={swatch.label}
                    onClick={() => {
                      setColor(swatch.value);
                      setTool('pen');
                    }}
                    className={`h-4 w-4 rounded-full border-2 transition ${
                      color === swatch.value && tool === 'pen'
                        ? 'scale-110 border-[#d4a574]'
                        : 'border-white/30'
                    }`}
                    style={{ backgroundColor: swatch.value }}
                  />
                ))}
              </div>
            </>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {tab === 'draw' && (
            <>
              <button
                type="button"
                onClick={() => handleSwitchPage(-1)}
                disabled={pageIdx === 0}
                className="rounded-lg bg-white/10 p-1.5 text-slate-200 disabled:opacity-40"
                aria-label="Previous page"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
              </button>
              <span className="font-mono text-[11px] text-slate-300">
                {pageIdx + 1}/{pages.length}
              </span>
              <button
                type="button"
                onClick={() => handleSwitchPage(1)}
                disabled={pageIdx >= pages.length - 1}
                className="rounded-lg bg-white/10 p-1.5 text-slate-200 disabled:opacity-40"
                aria-label="Next page"
              >
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={handleAddPage}
                className="inline-flex items-center gap-1 rounded-lg bg-white/10 px-2 py-1 text-[11px] font-medium text-slate-200"
              >
                <Plus className="h-3 w-3" />
                Page
              </button>

              <button
                type="button"
                onClick={() => setPencilOnly((v) => !v)}
                className={`rounded-lg px-2.5 py-1 text-[11px] font-semibold ${
                  pencilOnly ? 'bg-[#68a37d] text-[#0d1117]' : 'bg-white/10 text-slate-300'
                }`}
              >
                Pencil Only: {pencilOnly ? 'ON' : 'OFF'}
              </button>

              <button
                type="button"
                onClick={() => changeZoom(-0.25)}
                className="rounded-lg bg-white/10 p-1.5 text-slate-200"
                aria-label="Zoom out"
              >
                <Minus className="h-3 w-3" />
              </button>
              <button
                type="button"
                onClick={resetView}
                className="rounded-lg bg-white/10 px-2 py-1 font-mono text-[11px] text-slate-200"
              >
                {zoomPct}%
              </button>
              <button
                type="button"
                onClick={() => changeZoom(0.25)}
                className="rounded-lg bg-white/10 p-1.5 text-slate-200"
                aria-label="Zoom in"
              >
                <Plus className="h-3 w-3" />
              </button>
              <button
                type="button"
                onClick={handleUndo}
                className="rounded-lg bg-white/10 p-1.5 text-slate-200"
                aria-label="Undo stroke"
              >
                <Undo2 className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={handleClear}
                className="rounded-lg bg-white/10 p-1.5 text-rose-300"
                aria-label="Clear page"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </>
          )}

          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            className="rounded-lg bg-white/10 p-1.5 text-slate-200"
            aria-label={expanded ? 'Half height' : 'Expand height'}
          >
            {expanded ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
          </button>
          <button
            type="button"
            onClick={() => {
              if (tab === 'draw') {
                const updated = snapshotCurrentPage();
                persistDraft(updated, notes);
              }
              setOpen(false);
            }}
            className="rounded-lg bg-white/10 p-1.5 text-slate-200"
            aria-label="Close scratchpad"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {tab === 'draw' ? (
        <div
          ref={viewportRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerEnd}
          onPointerCancel={handlePointerEnd}
          className={`relative flex-1 overflow-hidden rounded-2xl border border-white/15 bg-[#ece7dc] ${
            tool === 'hand' ? 'cursor-grab' : 'cursor-crosshair'
          }`}
          style={{ touchAction: 'none' }}
        >
          <div
            ref={stageRef}
            className="h-[1200px] w-[1200px] origin-top-left"
          >
            <canvas
              ref={canvasRef}
              width={CANVAS_SIZE * CANVAS_DPR}
              height={CANVAS_SIZE * CANVAS_DPR}
              className="block h-[1200px] w-[1200px] bg-[#fffdf8]"
              style={{
                touchAction: 'none',
                backgroundImage:
                  'linear-gradient(to right, rgba(23,28,36,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(23,28,36,0.06) 1px, transparent 1px)',
                backgroundSize: '28px 28px',
              }}
            />
          </div>
        </div>
      ) : (
        <textarea
          value={notes}
          onChange={(e) => {
            const val = e.target.value;
            setNotes(val);
            persistDraft(pages, val);
          }}
          placeholder="Ketik catatan cepat di sini (angka, nama jalan, keyword)..."
          className="w-full flex-1 resize-none rounded-2xl border border-white/15 bg-black/25 p-3.5 text-sm leading-relaxed text-white placeholder-slate-500 outline-none focus:border-[#88b4e6]"
        />
      )}
    </div>
  );
}
