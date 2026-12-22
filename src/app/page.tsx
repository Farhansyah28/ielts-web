'use client';

import { useCallback, useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import type { EdinburghWeatherPayload } from '@/app/api/weather/route';
import { EdinburghBackdrop } from '@/components/EdinburghBackdrop';
import { ListeningModule } from '@/components/ListeningModule';
import { MockTestRunner } from '@/components/MockTestRunner';
import { NotebookModal } from '@/components/NotebookModal';
import { ReadingModule } from '@/components/ReadingModule';
import { SettingsModal } from '@/components/SettingsModal';
import { SetupWizard } from '@/components/SetupWizard';
import { SpeakingModule } from '@/components/SpeakingModule';
import { WritingModule } from '@/components/WritingModule';
import {
  CoachAdvice,
  generateStudyCoachAdvice,
  getServerAIStatus,
  isAIReady,
} from '@/lib/ai-client';
import { averageIeltsBand } from '@/lib/ielts';
import {
  getStarterReadingSets,
  getStarterWritingSets,
  STARTER_LISTENING_SETS,
  STARTER_SPEAKING_SETS,
} from '@/lib/starter-pack';
import {
  DEFAULT_SETTINGS,
  getCompletedTestMap,
  getStudyActivity,
  getWeakestQuestionTypes,
  loadExamMode,
  loadHistory,
  loadMistakes,
  loadOnboarded,
  loadSettings,
  loadTheme,
  loadVocab,
  saveExamMode,
  saveTheme,
  syncFromServer,
  ThemeMode,
} from '@/lib/storage';
import {
  AISettings,
  AttemptRecord,
  ExamMode,
  MistakeEntry,
  ModuleType,
  QuestionType,
  VocabEntry,
} from '@/lib/types';
import {
  BookMarked,
  BookOpen,
  Check,
  Flame,
  Headphones,
  LayoutGrid,
  Loader2,
  Mic,
  Moon,
  PenTool,
  PlayCircle,
  Settings,
  Sparkles,
  Sun,
  X,
} from 'lucide-react';

type ActiveView = 'home' | ModuleType | 'mock';

export default function HomePage() {
  const [settings, setSettings] = useState<AISettings>(DEFAULT_SETTINGS);
  const [mode, setMode] = useState<ExamMode>('academic');
  const [theme, setTheme] = useState<ThemeMode>('light');
  const [view, setView] = useState<ActiveView>('home');

  const changeView = useCallback((nextView: ActiveView) => {
    setView(nextView);
    if (typeof window !== 'undefined') {
      try {
        if (nextView === 'mock') {
          window.sessionStorage.removeItem('ielts_active_view');
        } else {
          window.sessionStorage.setItem('ielts_active_view', nextView);
        }
      } catch {
        // Ignore storage errors
      }
    }
  }, []);
  const [history, setHistory] = useState<AttemptRecord[]>([]);
  const [vocab, setVocab] = useState<VocabEntry[]>([]);
  const [mistakes, setMistakes] = useState<MistakeEntry[]>([]);
  const [weakTypes, setWeakTypes] = useState<
    { type: QuestionType; accuracy: number; total: number }[]
  >([]);
  const [completedMap, setCompletedMap] = useState<
    Record<string, { attempts: number; bestBand: number }>
  >({});
  const [activity, setActivity] = useState<{
    streakDays: number;
    todayModules: ModuleType[];
  }>({ streakDays: 0, todayModules: [] });
  const [selectedAttempt, setSelectedAttempt] = useState<AttemptRecord | null>(null);
  const [showAllSessions, setShowAllSessions] = useState(false);
  const [aiReady, setAiReady] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showNotebook, setShowNotebook] = useState(false);
  const [notebookTab, setNotebookTab] = useState<'vocab' | 'flashcards' | 'mistakes'>('vocab');
  const [showWizard, setShowWizard] = useState(false);
  const [coachAdvice, setCoachAdvice] = useState<CoachAdvice | null>(null);
  const [loadingCoach, setLoadingCoach] = useState(false);
  const [coachError, setCoachError] = useState('');
  const [edinburghWeather, setEdinburghWeather] = useState<EdinburghWeatherPayload | null>(null);

  const applyLocalState = useCallback(() => {
    const savedTheme = loadTheme();
    const loadedSettings = loadSettings();
    setSettings(loadedSettings);
    setMode(loadExamMode());
    setTheme(savedTheme);
    document.documentElement.dataset.theme = savedTheme;
    setHistory(loadHistory());
    setVocab(loadVocab());
    setMistakes(loadMistakes());
    setWeakTypes(getWeakestQuestionTypes());
    setCompletedMap(getCompletedTestMap());
    setActivity(getStudyActivity());
    setAiReady(isAIReady(loadedSettings));
    setShowWizard(!loadOnboarded());
    try {
      const savedView = window.sessionStorage.getItem('ielts_active_view') as ActiveView | null;
      if (
        savedView === 'home' ||
        savedView === 'listening' ||
        savedView === 'reading' ||
        savedView === 'writing' ||
        savedView === 'speaking'
      ) {
        setView(savedView);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const refreshData = useCallback(() => {
    applyLocalState();
    getServerAIStatus().then(() => {
      setAiReady(isAIReady(loadSettings()));
    });
  }, [applyLocalState]);

  useEffect(() => {
    const id = window.setTimeout(() => {
      refreshData();
      syncFromServer().then(({ synced }) => {
        if (synced) applyLocalState();
      });
    }, 0);
    return () => window.clearTimeout(id);
  }, [applyLocalState, refreshData]);

  const handleToggleMode = (nextMode: ExamMode) => {
    setMode(nextMode);
    saveExamMode(nextMode);
  };

  const handleToggleTheme = () => {
    const next: ThemeMode = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    saveTheme(next);
    document.documentElement.dataset.theme = next;
  };

  const openNotebook = (tab: 'vocab' | 'flashcards' | 'mistakes' = 'vocab') => {
    setNotebookTab(tab);
    setShowNotebook(true);
  };

  const latestBands = useMemo(() => {
    const findLatest = (mod: ModuleType) =>
      history.find((h) => h.module === mod && h.band > 0)?.band;
    const l = findLatest('listening');
    const r = findLatest('reading');
    const w = findLatest('writing');
    const s = findLatest('speaking');
    const valid = [l, r, w, s].filter((v): v is number => typeof v === 'number' && v > 0);
    return {
      listening: l,
      reading: r,
      writing: w,
      speaking: s,
      overall: valid.length > 0 ? averageIeltsBand(valid) : 0,
    };
  }, [history]);

  const handleCoachAdvice = async () => {
    setCoachError('');
    setLoadingCoach(true);
    try {
      const advice = await generateStudyCoachAdvice(settings, {
        targetBand: settings.targetBand,
        latestBands: {
          listening: latestBands.listening,
          reading: latestBands.reading,
          writing: latestBands.writing,
          speaking: latestBands.speaking,
        },
        weakTypes: weakTypes.slice(0, 4),
        recentMistakes: mistakes.slice(0, 3).map((m) => ({
          original: m.original,
          correction: m.correction,
        })),
      });
      setCoachAdvice(advice);
    } catch (err) {
      setCoachError(err instanceof Error ? err.message : 'Gagal memuat saran AI.');
    } finally {
      setLoadingCoach(false);
    }
  };

  const navItems: {
    id: ActiveView;
    label: string;
    landmark: string;
    icon: typeof LayoutGrid;
    band?: number;
    accent: string;
  }[] = [
    {
      id: 'home',
      label: 'Overview',
      landmark: 'Study Dashboard',
      icon: LayoutGrid,
      accent: 'text-[#d4a574]',
    },
    {
      id: 'listening',
      label: 'Listening',
      landmark: 'Audio & Script',
      icon: Headphones,
      band: latestBands.listening,
      accent: 'text-[#88b4e6]',
    },
    {
      id: 'reading',
      label: 'Reading',
      landmark: 'Passages & Qs',
      icon: BookOpen,
      band: latestBands.reading,
      accent: 'text-[#d4a574]',
    },
    {
      id: 'writing',
      label: 'Writing',
      landmark: 'Task 1 & 2',
      icon: PenTool,
      band: latestBands.writing,
      accent: 'text-[#b59ce6]',
    },
    {
      id: 'speaking',
      label: 'Speaking',
      landmark: 'Part 1–3 Interview',
      icon: Mic,
      band: latestBands.speaking,
      accent: 'text-[#7ab88e]',
    },
    {
      id: 'mock',
      label: 'Full Mock',
      landmark: '2h 45m Exam',
      icon: PlayCircle,
      accent: 'text-[#d4a574]',
    },
  ];

  const ringRadius = 46;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const bandRatio = Math.min(1, latestBands.overall / 9);
  const ringOffset = ringCircumference * (1 - bandRatio);

  const starterCounts = {
    listening: STARTER_LISTENING_SETS.length,
    reading: getStarterReadingSets(mode).length,
    writing: getStarterWritingSets(mode).length,
    speaking: STARTER_SPEAKING_SETS.length,
  };

  const trackStarterIds = [
    ...STARTER_LISTENING_SETS.map((s) => s.id),
    ...getStarterReadingSets(mode).map((s) => s.id),
    ...getStarterWritingSets(mode).map((s) => s.id),
    ...STARTER_SPEAKING_SETS.map((s) => s.id),
  ];
  const completedStarterCount = trackStarterIds.filter((id) =>
    Boolean(completedMap[id])
  ).length;
  const coursePct =
    trackStarterIds.length > 0
      ? Math.round((completedStarterCount / trackStarterIds.length) * 100)
      : 0;

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden px-3 py-3 pb-[max(3.5rem,env(safe-area-inset-bottom))] sm:px-5 sm:py-5 lg:px-6">
      <EdinburghBackdrop onWeatherChange={setEdinburghWeather} />

      <div className="mx-auto flex w-full max-w-[1640px] flex-col gap-4 lg:flex-row lg:items-start lg:gap-5">
        {/* Desktop Left Glass Rail */}
        <aside className="ios-glass-rail hidden w-[268px] shrink-0 flex-col justify-between rounded-[28px] p-4 lg:sticky lg:top-5 lg:flex lg:min-h-[calc(100vh-2.5rem)] xl:w-[286px]">
          <div className="space-y-5">
            {/* Crest */}
            <div className="flex items-center gap-3 px-1">
              <Image
                src="/logo.png"
                alt="Edinburgh IELTS Studio"
                width={40}
                height={40}
                className="h-10 w-10 rounded-2xl border border-[#d4a574]/40 object-cover"
              />
              <div className="min-w-0">
                <p className="truncate font-serif text-lg font-semibold leading-tight text-[#f4f1ea]">
                  {settings.learnerName ? `${settings.learnerName}’s Desk` : 'Edinburgh IELTS'}
                </p>
                <p className="text-[10px] uppercase tracking-[0.16em] text-slate-400">
                  Edinburgh · {mode === 'academic' ? 'Academic' : 'General'}
                </p>
              </div>
            </div>

            {/* Navigation */}
            <nav className="space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const active = view === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => changeView(item.id)}
                    className={`flex w-full items-center justify-between rounded-2xl px-3 py-2.5 text-left transition ${
                      active
                        ? 'border border-white/15 bg-white/10 text-white shadow-sm'
                        : 'border border-transparent text-slate-300 hover:bg-white/[0.05] hover:text-white'
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <Icon className={`h-4 w-4 ${active ? item.accent : 'text-slate-400'}`} />
                      <span>
                        <span className="block text-xs font-semibold">{item.label}</span>
                        <span className="block text-[10px] text-slate-400">
                          {item.landmark}
                        </span>
                      </span>
                    </span>
                    {typeof item.band === 'number' && (
                      <span className="rounded-lg bg-white/10 px-2 py-0.5 font-mono text-[11px] font-semibold text-[#d4a574]">
                        {item.band.toFixed(1)}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Bottom Rail Controls */}
          <div className="space-y-2.5 border-t border-white/10 pt-4">
            <button
              type="button"
              onClick={() => openNotebook('vocab')}
              className="ios-glass-soft flex w-full items-center justify-between rounded-2xl px-3.5 py-2.5 text-xs text-slate-200 transition hover:bg-white/10"
            >
              <span className="flex items-center gap-2 font-medium">
                <BookMarked className="h-4 w-4 text-[#d4a574]" />
                Vocab & Mistakes
              </span>
              <span className="rounded-full bg-white/10 px-2 py-0.5 font-mono text-[10px]">
                {vocab.length + mistakes.length}
              </span>
            </button>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={handleToggleTheme}
                className="ios-glass-soft flex items-center justify-center gap-1.5 rounded-2xl px-3 py-2.5 text-xs font-medium text-slate-200 transition hover:bg-white/10"
              >
                {theme === 'dark' ? (
                  <>
                    <Sun className="h-3.5 w-3.5 text-[#d4a574]" />
                    Light
                  </>
                ) : (
                  <>
                    <Moon className="h-3.5 w-3.5 text-[#8f74c2]" />
                    Dark
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => setShowSettings(true)}
                className={`flex items-center justify-center gap-1.5 rounded-2xl border px-3 py-2.5 text-xs font-medium transition ${
                  aiReady
                    ? 'border-white/10 bg-white/[0.04] text-slate-200 hover:bg-white/10'
                    : 'border-[#d4a574]/50 bg-[#d4a574]/10 text-[#d4a574]'
                }`}
              >
                <Settings className="h-3.5 w-3.5" />
                <span>{aiReady ? 'Settings' : 'Setup AI'}</span>
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    aiReady ? 'bg-[#5c8d6d]' : 'bg-[#d4a574]'
                  }`}
                />
              </button>
            </div>
          </div>
        </aside>

        {/* Mobile / Tablet Compact Header + Nav */}
        <header className="ios-glass flex flex-col gap-3 rounded-3xl p-3.5 lg:hidden">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <Image
                src="/logo.png"
                alt="Edinburgh IELTS Studio"
                width={36}
                height={36}
                className="h-9 w-9 rounded-xl border border-[#d4a574]/40 object-cover"
              />
              <div>
                <p className="text-[10px] uppercase tracking-[0.16em] text-[#d4a574]">
                  Edinburgh Studio
                </p>
                <h1 className="font-serif text-base font-semibold text-white">
                  {settings.learnerName ? `${settings.learnerName}’s Desk` : 'IELTS Companion'}
                </h1>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={handleToggleTheme}
                className="ios-pill rounded-xl p-2 text-slate-200"
                aria-label="Toggle light or dark mode"
              >
                {theme === 'dark' ? (
                  <Sun className="h-4 w-4 text-[#d4a574]" />
                ) : (
                  <Moon className="h-4 w-4 text-[#8f74c2]" />
                )}
              </button>
              <button
                type="button"
                onClick={() => openNotebook('vocab')}
                className="ios-pill rounded-xl p-2.5 text-slate-200"
                aria-label="Open notebook"
              >
                <BookMarked className="h-4 w-4 text-[#d4a574]" />
              </button>
              <button
                type="button"
                onClick={() => setShowSettings(true)}
                className="ios-pill relative rounded-xl p-2.5 text-slate-200"
                aria-label="Open settings"
              >
                <Settings className="h-4 w-4" />
                <span
                  className={`absolute right-1.5 top-1.5 h-2 w-2 rounded-full ${
                    aiReady ? 'bg-[#68a37d]' : 'bg-amber-400'
                  }`}
                />
              </button>
            </div>
          </div>

          <div className="flex gap-1.5 overflow-x-auto pb-0.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = view === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => changeView(item.id)}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                    active
                      ? 'bg-[#d4a574] text-[#0c0f14]'
                      : 'bg-white/5 text-slate-300'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {item.label}
                </button>
              );
            })}
          </div>
        </header>

        {/* Main Full-Width Bento Stage */}
        <main className="min-w-0 flex-1 space-y-4">
          {view === 'home' && (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
              {/* Row 1 Left: Edinburgh Editorial Hero */}
              <section className="ios-glass relative overflow-hidden rounded-[28px] p-6 sm:p-7 md:col-span-7 xl:col-span-8">
                <div className="relative z-10 flex h-full flex-col justify-between gap-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#d4a574]/30 bg-[#d4a574]/10 px-3 py-1 text-[11px] font-medium text-[#d4a574]">
                        <Image
                          src="/logo.png"
                          alt=""
                          width={16}
                          height={16}
                          className="h-4 w-4 rounded object-cover"
                        />
                        {mode === 'academic' ? 'IELTS Academic' : 'IELTS General Training'}
                      </span>
                      {edinburghWeather && (
                        <span className="rounded-full bg-white/[0.06] px-2.5 py-1 text-[11px] text-slate-300">
                          Edinburgh{typeof edinburghWeather.tempC === 'number' ? ` · ${edinburghWeather.tempC}°C` : ''} · {edinburghWeather.label}
                        </span>
                      )}
                    </div>
                    <span className="text-[11px] font-mono text-slate-400">
                      {starterCounts.listening +
                        starterCounts.reading +
                        starterCounts.writing +
                        starterCounts.speaking}{' '}
                      Starter Sets · Saved Locally
                    </span>
                  </div>

                  <div className="max-w-2xl">
                    <h2 className="font-serif text-3xl font-semibold leading-[1.15] tracking-tight text-[#f4f1ea] sm:text-4xl xl:text-[40px]">
                      {settings.learnerName ? (
                        <span className="block">Welcome back, {settings.learnerName}.</span>
                      ) : null}
                      <span className="whitespace-nowrap">
                        Target Band{' '}
                        <span className="text-[#d4a574]">
                          {settings.targetBand.toFixed(1)}
                        </span>
                      </span>
                    </h2>
                    <p className="mt-2.5 max-w-xl text-xs leading-relaxed text-slate-300 sm:text-sm">
                      Latihan Listening, Reading, Writing, dan Speaking dengan format resmi IELTS, lengkap dengan koreksi otomatis dan catatan kesalahan.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => changeView('mock')}
                      className="inline-flex items-center gap-2 rounded-2xl bg-[#d4a574] px-5 py-3 text-xs font-semibold text-[#0c0f14] transition hover:brightness-110 sm:text-sm"
                    >
                      <PlayCircle className="h-4 w-4" />
                      Start Full Mock (2h 45m)
                    </button>
                    <button
                      type="button"
                      onClick={() => setShowWizard(true)}
                      className="rounded-2xl border border-white/15 bg-white/[0.06] px-4 py-3 text-xs font-medium text-white transition hover:bg-white/10 sm:text-sm"
                    >
                      Setup Guide
                    </button>
                  </div>
                </div>

                {/* Botanical Wildflower Accent */}
                <svg
                  viewBox="0 0 96 110"
                  className="ed-sway pointer-events-none absolute -bottom-1 right-4 h-24 w-20 opacity-35 sm:right-8 sm:h-28 sm:w-24 xl:right-52"
                  aria-hidden="true"
                >
                  <path
                    d="M48 110 Q45 72 38 36 M45 80 Q28 66 20 56 M47 64 Q64 52 72 42"
                    fill="none"
                    stroke="var(--ed-moss)"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <circle cx="38" cy="32" r="7.5" fill="var(--ed-thistle)" />
                  <circle cx="31" cy="29" r="5" fill="var(--ed-thistle)" opacity="0.75" />
                  <circle cx="45" cy="29" r="5" fill="var(--ed-thistle)" opacity="0.75" />
                  <circle cx="38" cy="32" r="3" fill="var(--ed-sandstone)" />
                  <circle cx="19" cy="54" r="4.5" fill="var(--ed-sandstone)" opacity="0.85" />
                  <circle cx="74" cy="40" r="5" fill="var(--ed-thistle)" opacity="0.8" />
                </svg>

                {/* Architectural Castle Line Art Accent */}
                <svg
                  viewBox="0 0 240 160"
                  className="pointer-events-none absolute -bottom-2 right-4 hidden h-40 w-56 opacity-[0.14] xl:block"
                  aria-hidden="true"
                >
                  <path
                    fill="none"
                    stroke="#d4a574"
                    strokeWidth="1.5"
                    d="M15,150 L15,112 L42,112 L42,88 L56,88 L56,64 L78,64 L78,44 L118,44 L118,64 L144,64 L144,86 L176,86 L176,108 L225,108 L225,150 M78,44 L78,28 L88,28 L88,36 L98,36 L98,28 L108,28 L108,36 L118,36 L118,44 M68,150 L68,118 C68,104 92,104 92,118 L92,150"
                  />
                </svg>
              </section>

              {/* Row 1 Right: Band Overview Ring */}
              <section className="ios-glass flex flex-col justify-between rounded-[28px] p-6 md:col-span-5 xl:col-span-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Band Overview
                  </span>
                  <span className="rounded-full bg-[#5c8d6d]/20 px-2.5 py-0.5 text-[11px] font-semibold text-[#8ed0a4]">
                    Target {settings.targetBand.toFixed(1)}
                  </span>
                </div>

                <div className="my-4 flex items-center gap-5">
                  <div className="relative flex h-28 w-28 shrink-0 items-center justify-center">
                    <svg viewBox="0 0 112 112" className="h-28 w-28 -rotate-90">
                      <circle
                        cx="56"
                        cy="56"
                        r={ringRadius}
                        fill="none"
                        stroke="var(--chart-grid)"
                        strokeWidth="9"
                      />
                      <circle
                        cx="56"
                        cy="56"
                        r={ringRadius}
                        fill="none"
                        stroke="#d4a574"
                        strokeWidth="9"
                        strokeLinecap="round"
                        strokeDasharray={ringCircumference}
                        strokeDashoffset={ringOffset}
                      />
                    </svg>
                    <div className="absolute text-center">
                      <span className="block font-serif text-3xl font-bold text-white">
                        {latestBands.overall > 0 ? latestBands.overall.toFixed(1) : '—'}
                      </span>
                      <span className="text-[10px] uppercase tracking-wider text-slate-400">
                        Overall
                      </span>
                    </div>
                  </div>

                  <div className="flex-1 space-y-2.5">
                    {(
                      [
                        ['Listening', latestBands.listening, '#88b4e6'],
                        ['Reading', latestBands.reading, '#d4a574'],
                        ['Writing', latestBands.writing, '#8f74c2'],
                        ['Speaking', latestBands.speaking, '#5c8d6d'],
                      ] as const
                    ).map(([label, val, color]) => (
                      <div key={label} className="space-y-1">
                        <div className="flex justify-between text-[11px]">
                          <span className="text-slate-300">{label}</span>
                          <span className="font-mono font-semibold text-white">
                            {val ? val.toFixed(1) : '—'}
                          </span>
                        </div>
                        <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                          <div
                            className="h-full rounded-full transition-all"
                            style={{
                              width: `${val ? (val / 9) * 100 : 0}%`,
                              backgroundColor: val ? color : 'transparent',
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <p className="text-[11px] text-slate-400">
                  {history.length > 0
                    ? `Terakhir dihitung dari ${history.length} sesi latihan.`
                    : 'Selesaikan satu modul untuk menghitung estimasi Band.'}
                </p>
              </section>

              {/* Row 2: 4 Skill Bento Cards */}
              {(
                [
                  {
                    id: 'listening' as const,
                    landmark: 'Module 01 · Audio',
                    title: 'Listening',
                    meta: `${starterCounts.listening} Starter Sets · Audio`,
                    desc: 'Multi-speaker UK/AU TTS, play-once mode, & AI distractor review.',
                    icon: Headphones,
                    band: latestBands.listening,
                    tint: 'border-t-[#88b4e6]/50 hover:border-[#88b4e6]/55',
                    iconBg: 'bg-[#88b4e6]/15 text-[#88b4e6]',
                  },
                  {
                    id: 'reading' as const,
                    landmark: 'Module 02 · Passages',
                    title: 'Reading',
                    meta: `${starterCounts.reading} ${mode === 'academic' ? 'Acad' : 'Gen'} Sets · Passages`,
                    desc: 'Split-pane passage, T/F/NG, Matching Headings & evidence quotes.',
                    icon: BookOpen,
                    band: latestBands.reading,
                    tint: 'border-t-[#d4a574]/50 hover:border-[#d4a574]/55',
                    iconBg: 'bg-[#d4a574]/15 text-[#d4a574]',
                  },
                  {
                    id: 'writing' as const,
                    landmark: 'Module 03 · Essays',
                    title: 'Writing',
                    meta: `${starterCounts.writing} Prompt Sets · Task 1 & 2`,
                    desc: 'SVG Line/Bar/Pie/Process charts or letters + strict 4-criteria rubric.',
                    icon: PenTool,
                    band: latestBands.writing,
                    tint: 'border-t-[#8f74c2]/50 hover:border-[#8f74c2]/55',
                    iconBg: 'bg-[#8f74c2]/15 text-[#b59ce6]',
                  },
                  {
                    id: 'speaking' as const,
                    landmark: 'Module 04 · Interview',
                    title: 'Speaking',
                    meta: `${starterCounts.speaking} Interview Sets · Part 1–3`,
                    desc: 'AI Examiner voice turn, cue card timer, Safari audio + text fallback.',
                    icon: Mic,
                    band: latestBands.speaking,
                    tint: 'border-t-[#5c8d6d]/50 hover:border-[#5c8d6d]/55',
                    iconBg: 'bg-[#5c8d6d]/15 text-[#7ab88e]',
                  },
                ] as const
              ).map((card) => {
                const Icon = card.icon;
                return (
                  <button
                    key={card.id}
                    type="button"
                    onClick={() => changeView(card.id)}
                    className={`ios-glass group flex flex-col justify-between rounded-[26px] border-t-2 p-5 text-left transition duration-200 hover:-translate-y-0.5 md:col-span-6 xl:col-span-3 ${card.tint}`}
                  >
                    <div>
                      <div className="mb-4 flex items-center justify-between">
                        <div className={`flex h-11 w-11 items-center justify-center rounded-2xl ${card.iconBg}`}>
                          <Icon className="h-5 w-5" />
                        </div>
                        {typeof card.band === 'number' ? (
                          <span className="rounded-xl bg-white/10 px-2.5 py-1 font-mono text-xs font-semibold text-white">
                            Band {card.band.toFixed(1)}
                          </span>
                        ) : (
                          <span className="rounded-xl bg-white/[0.06] px-2.5 py-1 text-[11px] font-medium text-slate-400">
                            Ready
                          </span>
                        )}
                      </div>

                      <p className="text-[10px] uppercase tracking-[0.16em] text-slate-400">
                        {card.landmark}
                      </p>
                      <h3 className="mt-0.5 font-serif text-2xl font-semibold text-[#f4f1ea]">
                        {card.title}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                        {card.desc}
                      </p>
                    </div>

                    <p className="mt-4 border-t border-white/10 pt-3 font-mono text-[11px] text-slate-400 group-hover:text-slate-200">
                      {card.meta} →
                    </p>
                  </button>
                );
              })}

              {/* Row 2.5: LMS Course Progress & Daily Study Plan */}
              <section className="ios-glass flex flex-col justify-between gap-4 rounded-[26px] p-5 md:col-span-12 lg:flex-row lg:items-center">
                <div className="min-w-0 flex-1 space-y-2">
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="text-sm font-semibold text-white">
                      Course Progress ({mode === 'academic' ? 'Academic' : 'General'})
                    </h3>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#d4a574]/15 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[#d4a574]">
                      <Flame className="h-3 w-3" />
                      {activity.streakDays} day streak
                    </span>
                    <span className="font-mono text-xs text-slate-400">
                      {completedStarterCount}/{trackStarterIds.length} Starter Sets ({coursePct}%)
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#d4a574] to-[#68a37d] transition-all"
                      style={{ width: `${coursePct}%` }}
                    />
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[11px] font-medium text-slate-400">
                    Today’s Plan:
                  </span>
                  {(['listening', 'reading', 'writing', 'speaking'] as const).map(
                    (mod) => {
                      const doneToday = activity.todayModules.includes(mod);
                      return (
                        <button
                          key={mod}
                          type="button"
                          onClick={() => changeView(mod)}
                          className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-medium capitalize transition ${
                            doneToday
                              ? 'bg-[#68a37d]/20 text-[#9ae6b4]'
                              : 'bg-white/[0.06] text-slate-200 hover:bg-white/10'
                          }`}
                        >
                          {doneToday && <Check className="h-3 w-3" />}
                          {mod}
                        </button>
                      );
                    }
                  )}
                </div>
              </section>

              {/* Row 3: Analytical & Vault Bento Row */}
              <section className="ios-glass rounded-[28px] p-5 md:col-span-12 xl:col-span-5">
                <div className="mb-3 flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-white">Recent Sessions</h3>
                  <span className="font-mono text-xs text-slate-400">
                    {history.length} logged · klik untuk review
                  </span>
                </div>
                {history.length === 0 ? (
                  <div className="ios-glass-soft rounded-2xl p-6 text-center text-xs text-slate-400">
                    Belum ada riwayat tes. Pilih modul di atas atau mulai dari Starter Pack (0 token).
                  </div>
                ) : (
                  <div className="space-y-2">
                    {(showAllSessions ? history : history.slice(0, 3)).map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setSelectedAttempt(item)}
                        className="ios-glass-soft flex w-full items-center justify-between gap-3 rounded-2xl px-3.5 py-2.5 text-left text-xs transition hover:bg-white/10"
                      >
                        <div className="min-w-0">
                          <p className="truncate font-medium text-white">{item.title}</p>
                          <p className="text-[11px] capitalize text-slate-400">
                            {item.module} · {item.mode} · {item.summary}
                          </p>
                        </div>
                        <span className="shrink-0 rounded-xl bg-[#d4a574]/20 px-2.5 py-1 font-mono font-semibold text-[#d4a574]">
                          {item.band > 0 ? item.band.toFixed(1) : '—'}
                        </span>
                      </button>
                    ))}
                    {history.length > 3 && (
                      <button
                        type="button"
                        onClick={() => setShowAllSessions((v) => !v)}
                        className="w-full rounded-xl bg-white/[0.05] py-1.5 text-[11px] font-medium text-slate-300 transition hover:bg-white/10"
                      >
                        {showAllSessions
                          ? 'Tampilkan 3 sesi terbaru'
                          : `Lihat semua (${history.length} sesi)`}
                      </button>
                    )}
                  </div>
                )}
              </section>

              <section className="ios-glass flex flex-col justify-between rounded-[28px] p-5 md:col-span-6 xl:col-span-4">
                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <h3 className="text-sm font-semibold text-white">
                      Practice Focus
                    </h3>
                    <span className="text-[11px] text-[#b59ce6]">Question Accuracy</span>
                  </div>
                  <p className="text-xs text-slate-400">
                    Pemetaan tipe soal yang paling sering salah agar latihan berikutnya lebih tepat sasaran.
                  </p>
                </div>

                {weakTypes.length > 0 ? (
                  <div className="my-3 space-y-2">
                    {weakTypes.slice(0, 3).map((w) => (
                      <div key={w.type} className="space-y-1">
                        <div className="flex justify-between font-mono text-[11px]">
                          <span className="uppercase text-slate-200">{w.type}</span>
                          <span className="text-[#d4a574]">
                            {w.accuracy}% ({w.total} Qs)
                          </span>
                        </div>
                        <div className="h-1.5 overflow-hidden rounded-full bg-white/10">
                          <div
                            className="h-full rounded-full bg-[#8f74c2]"
                            style={{ width: `${Math.max(8, w.accuracy)}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="ios-glass-soft my-4 rounded-2xl p-3.5 text-xs text-slate-300">
                    Selesaikan 1 latihan Reading atau Listening untuk memetakan akurasi T/F/NG, Completion, & MCQ.
                  </div>
                )}

                <div className="space-y-2.5">
                  {mistakes[0] && (
                    <button
                      type="button"
                      onClick={() => openNotebook('mistakes')}
                      className="ios-glass-soft w-full rounded-xl px-3 py-2 text-left text-[11px] leading-relaxed text-slate-300 transition hover:bg-white/10"
                    >
                      <span className="font-semibold text-slate-400">Latest trap: </span>
                      <span className="break-words text-rose-400">{mistakes[0].original}</span>
                      {' → '}
                      <span className="break-words text-[#68a37d]">{mistakes[0].correction}</span>
                    </button>
                  )}

                  {coachAdvice && (
                    <div className="ios-glass-soft space-y-1.5 rounded-xl border-[#8f74c2]/35 p-3 text-[11px] leading-relaxed">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-semibold text-[#b59ce6]">
                          AI Coach · {coachAdvice.focusModule.toUpperCase()}
                        </span>
                        <button
                          type="button"
                          onClick={() => changeView(coachAdvice.focusModule)}
                          className="rounded-lg bg-[#8f74c2]/20 px-2 py-0.5 font-semibold text-[#b59ce6] hover:bg-[#8f74c2]/30"
                        >
                          Latihan →
                        </button>
                      </div>
                      <p className="text-slate-200">{coachAdvice.headline}</p>
                      <ul className="list-disc space-y-0.5 pl-4 text-slate-400">
                        {coachAdvice.steps.map((step, i) => (
                          <li key={i}>{step}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {coachError && (
                    <p className="text-[11px] text-rose-400">{coachError}</p>
                  )}

                  <button
                    type="button"
                    disabled={loadingCoach}
                    onClick={handleCoachAdvice}
                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-[#8f74c2]/35 bg-[#8f74c2]/10 py-2 text-xs font-semibold text-[#b59ce6] transition hover:bg-[#8f74c2]/20 disabled:opacity-50"
                  >
                    {loadingCoach ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    ) : (
                      <Sparkles className="h-3.5 w-3.5" />
                    )}
                    {loadingCoach ? 'Analyzing Progress...' : 'AI Coach Advice'}
                  </button>
                </div>
              </section>

              <section className="ios-glass flex flex-col justify-between rounded-[28px] p-5 md:col-span-6 xl:col-span-3">
                <div>
                  <div className="mb-2 flex items-center justify-between">
                    <h3 className="text-sm font-semibold text-white">Saved Vocabulary</h3>
                    <span className="font-mono text-xs text-[#d4a574]">
                      {vocab.length} words
                    </span>
                  </div>
                  {vocab.length > 0 ? (
                    <div className="mt-3 space-y-2">
                      {vocab.slice(0, 2).map((entry) => (
                        <div
                          key={entry.id}
                          className="ios-glass-soft space-y-0.5 rounded-2xl p-3"
                        >
                          <div className="flex items-baseline justify-between gap-2">
                            <p className="font-serif text-lg font-semibold text-[#f4f1ea]">
                              {entry.word}
                            </p>
                            {entry.bandLevel && (
                              <span className="shrink-0 font-mono text-[10px] text-[#d4a574]">
                                {entry.bandLevel}
                              </span>
                            )}
                          </div>
                          <p className="line-clamp-1 text-xs text-slate-300">{entry.meaning}</p>
                          <p className="line-clamp-1 text-[11px] italic text-slate-400">
                            “{entry.example}”
                          </p>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="ios-glass-soft mt-3 space-y-1 rounded-2xl p-3.5">
                      <p className="font-serif text-xl font-semibold text-[#d4a574]">
                        Architectural heritage
                      </p>
                      <p className="text-xs text-slate-300">
                        Warisan arsitektur bersejarah (Band 8.0)
                      </p>
                      <p className="text-[11px] italic text-slate-400">
                        “Preserving architectural heritage strengthens civic identity.”
                      </p>
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => openNotebook('vocab')}
                  className="mt-4 w-full rounded-2xl bg-white/10 py-2.5 text-xs font-semibold text-white transition hover:bg-white/15"
                >
                  Open Notebook ({vocab.length + mistakes.length})
                </button>
              </section>
            </div>
          )}

          {view === 'listening' && (
            <ListeningModule
              settings={settings}
              mode={mode}
              onDataChanged={refreshData}
            />
          )}
          {view === 'reading' && (
            <ReadingModule
              settings={settings}
              mode={mode}
              onModeChange={handleToggleMode}
              onDataChanged={refreshData}
            />
          )}
          {view === 'writing' && (
            <WritingModule
              settings={settings}
              mode={mode}
              onModeChange={handleToggleMode}
              onDataChanged={refreshData}
            />
          )}
          {view === 'speaking' && (
            <SpeakingModule
              settings={settings}
              mode={mode}
              onDataChanged={refreshData}
            />
          )}
          {view === 'mock' && (
            <MockTestRunner
              settings={settings}
              mode={mode}
              onModeChange={handleToggleMode}
              onDataChanged={refreshData}
              onExit={() => changeView('home')}
            />
          )}
        </main>
      </div>

      {showSettings && (
        <SettingsModal
          settings={settings}
          mode={mode}
          onModeChange={handleToggleMode}
          onSave={(next) => {
            setSettings(next);
            setAiReady(isAIReady(next));
          }}
          onClose={() => setShowSettings(false)}
          onDataChanged={refreshData}
          onOpenWizard={() => setShowWizard(true)}
        />
      )}

      {showWizard && (
        <SetupWizard
          initialSettings={settings}
          initialMode={mode}
          onComplete={(nextSettings, nextMode) => {
            setSettings(nextSettings);
            setMode(nextMode);
            refreshData();
          }}
          onClose={() => setShowWizard(false)}
        />
      )}

      {showNotebook && (
        <NotebookModal
          vocab={vocab}
          mistakes={mistakes}
          initialTab={notebookTab}
          onRefresh={refreshData}
          onClose={() => setShowNotebook(false)}
        />
      )}

      {selectedAttempt && (
        <div
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedAttempt(null);
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-3 backdrop-blur-md sm:p-4"
        >
          <div className="ios-glass max-h-[90dvh] w-full max-w-xl overflow-y-auto rounded-3xl p-5 sm:p-6">
            <div className="mb-4 flex items-start justify-between gap-3">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#d4a574]">
                  {selectedAttempt.module} · {selectedAttempt.mode} ·{' '}
                  {selectedAttempt.band > 0
                    ? `Band ${selectedAttempt.band.toFixed(1)}`
                    : 'Self-Practice'}
                </p>
                <h3 className="mt-0.5 font-serif text-2xl font-semibold text-white">
                  {selectedAttempt.title}
                </h3>
                <p className="mt-1 text-xs text-slate-400">
                  {selectedAttempt.summary} ·{' '}
                  {new Date(selectedAttempt.createdAt).toLocaleString()}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedAttempt(null)}
                className="rounded-full bg-white/10 p-2 text-slate-300 hover:bg-white/20"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="ios-glass-soft whitespace-pre-line rounded-2xl p-4 text-xs leading-relaxed text-slate-200 sm:text-sm">
              {selectedAttempt.reviewText ||
                'Ringkasan hasil latihan tersimpan. Kerjakan latihan baru untuk melihat detail koreksi di sini.'}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
