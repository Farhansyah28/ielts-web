'use client';

import { useEffect, useState } from 'react';
import {
  getServerAIStatus,
  ServerAIStatus,
  testAndFetchModels,
  unlockServerAI,
} from '@/lib/ai-client';
import { playSpeechQueue, unlockSpeech } from '@/lib/speech';
import {
  loadExamMode,
  loadSettings,
  saveExamMode,
  saveOnboarded,
  saveSettings,
  syncFromServer,
} from '@/lib/storage';
import { AISettings, ExamMode } from '@/lib/types';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  GraduationCap,
  Briefcase,
  Loader2,
  Volume2,
  X,
} from 'lucide-react';

interface SetupWizardProps {
  initialSettings: AISettings;
  initialMode: ExamMode;
  onComplete: (settings: AISettings, mode: ExamMode) => void;
  onClose: () => void;
}

const BAND_OPTIONS = [6.5, 7.0, 7.5, 8.0, 8.5];

export function SetupWizard({
  initialSettings,
  initialMode,
  onComplete,
  onClose,
}: SetupWizardProps) {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [form, setForm] = useState<AISettings>(initialSettings);
  const [mode, setMode] = useState<ExamMode>(initialMode);
  const [testing, setTesting] = useState(false);
  const [testStatus, setTestStatus] = useState<{ ok: boolean; msg: string } | null>(
    null
  );
  const [voiceTested, setVoiceTested] = useState(false);
  const [serverStatus, setServerStatus] = useState<ServerAIStatus>({
    serverKeyConfigured: false,
    unlocked: false,
  });
  const [passcode, setPasscode] = useState('');
  const [availableModels, setAvailableModels] = useState<string[]>([]);

  useEffect(() => {
    getServerAIStatus().then(setServerStatus);
  }, []);

  const handleUnlock = async () => {
    setTesting(true);
    setTestStatus(null);
    try {
      await unlockServerAI(passcode);
      const nextStatus = await getServerAIStatus();
      setServerStatus(nextStatus);
      setPasscode('');
      const { synced } = await syncFromServer();
      if (synced) {
        setForm((prev) => ({ ...loadSettings(), apiKey: prev.apiKey }));
        setMode(loadExamMode());
      }
      setTestStatus({ ok: true, msg: 'Passcode benar. AI & SQLite Sync siap dipakai!' });
    } catch (err) {
      setTestStatus({
        ok: false,
        msg: err instanceof Error ? err.message : 'Passcode salah.',
      });
    } finally {
      setTesting(false);
    }
  };

  const handleTestAI = async () => {
    setTesting(true);
    setTestStatus(null);
    try {
      const res = await testAndFetchModels(form);
      if (res.models.length > 0) {
        setAvailableModels(res.models);
        setForm((prev) => ({
          ...prev,
          generatorModel: res.suggestedGenerator,
          graderModel: res.suggestedGrader,
        }));
      }
      setTestStatus({
        ok: true,
        msg:
          res.models.length > 0
            ? `Terhubung (${res.models.length} model tersedia): "${res.reply}"`
            : `Berhasil terhubung: "${res.reply}"`,
      });
    } catch (err) {
      setTestStatus({
        ok: false,
        msg: err instanceof Error ? err.message : 'Gagal terhubung ke endpoint.',
      });
    } finally {
      setTesting(false);
    }
  };

  const handleTestVoice = () => {
    unlockSpeech();
    setVoiceTested(true);
    playSpeechQueue([
      {
        text: 'Welcome to Edinburgh. Your listening audio is ready.',
        accent: form.preferredAccent,
        gender: 'female',
        rate: form.speakingSpeed,
      },
    ]);
  };

  const finishWizard = () => {
    saveSettings(form);
    saveExamMode(mode);
    saveOnboarded(true);
    onComplete(form, mode);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-3 backdrop-blur-md sm:p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          saveOnboarded(true);
          onClose();
        }
      }}
    >
      <div className="ios-glass max-h-[90dvh] w-full max-w-xl overflow-y-auto rounded-[28px] p-5 sm:p-7">
        {/* Top Progress Header */}
        <div className="mb-5 flex items-center justify-between">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#d4a574]">
              Panduan Awal · Langkah {step} dari 4
            </p>
            <h2 className="mt-0.5 font-serif text-2xl font-semibold text-[#f4f1ea]">
              {step === 1 && 'Profil & Target Band'}
              {step === 2 && 'Pilih Jenis Tes IELTS'}
              {step === 3 && 'Hubungkan AI Korektor'}
              {step === 4 && 'Cek Suara & Siap Belajar'}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => {
              saveOnboarded(true);
              onClose();
            }}
            className="rounded-full bg-white/10 p-2 text-slate-300 hover:bg-white/20"
            aria-label="Close setup wizard"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Step Indicator Bars */}
        <div className="mb-6 grid grid-cols-4 gap-2">
          {([1, 2, 3, 4] as const).map((n) => (
            <div
              key={n}
              className={`h-1.5 rounded-full transition-colors ${
                n <= step ? 'bg-[#d4a574]' : 'bg-white/10'
              }`}
            />
          ))}
        </div>

        {/* Step 1: Name & Target */}
        {step === 1 && (
          <div className="space-y-5">
            <p className="text-xs leading-relaxed text-slate-300 sm:text-sm">
              Atur dulu nama panggilan dan target skor IELTS supaya latihan dan evaluasi lebih personal.
            </p>

            <label className="block space-y-1.5">
              <span className="text-xs font-medium text-slate-300">Nama Panggilan</span>
              <input
                type="text"
                value={form.learnerName}
                onChange={(e) => setForm({ ...form, learnerName: e.target.value })}
                placeholder="Misal: Nadia"
                className="w-full rounded-2xl border border-white/15 bg-black/30 px-4 py-2.5 text-sm text-white outline-none focus:border-[#d4a574]"
              />
            </label>

            <div className="space-y-2">
              <span className="block text-xs font-medium text-slate-300">
                Target Band Score
              </span>
              <div className="grid grid-cols-5 gap-2">
                {BAND_OPTIONS.map((b) => (
                  <button
                    key={b}
                    type="button"
                    onClick={() => setForm({ ...form, targetBand: b })}
                    className={`rounded-2xl py-2.5 font-mono text-sm font-semibold transition ${
                      form.targetBand === b
                        ? 'bg-[#d4a574] text-[#0c0f14]'
                        : 'ios-glass-soft text-slate-200 hover:bg-white/10'
                    }`}
                  >
                    {b.toFixed(1)}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Academic vs General */}
        {step === 2 && (
          <div className="space-y-4">
            <p className="text-xs leading-relaxed text-slate-300 sm:text-sm">
              Pilih sesuai tujuanmu. Bisa diganti kapan saja di menu kiri atau atas.
            </p>

            <div className="grid gap-3 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setMode('academic')}
                className={`rounded-2xl border p-4 text-left transition ${
                  mode === 'academic'
                    ? 'border-[#d4a574] bg-[#d4a574]/15'
                    : 'border-white/10 bg-white/[0.03] hover:bg-white/[0.07]'
                }`}
              >
                <GraduationCap className="mb-3 h-6 w-6 text-[#d4a574]" />
                <h3 className="text-sm font-semibold text-white">Academic</h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-300">
                  Untuk kuliah S1/S2/S3, beasiswa, atau registrasi profesi. Reading bersifat ilmiah dan Writing Task 1 berupa grafik/diagram.
                </p>
              </button>

              <button
                type="button"
                onClick={() => setMode('general')}
                className={`rounded-2xl border p-4 text-left transition ${
                  mode === 'general'
                    ? 'border-[#d4a574] bg-[#d4a574]/15'
                    : 'border-white/10 bg-white/[0.03] hover:bg-white/[0.07]'
                }`}
              >
                <Briefcase className="mb-3 h-6 w-6 text-[#8f74c2]" />
                <h3 className="text-sm font-semibold text-white">General Training</h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-300">
                  Untuk bekerja di luar negeri atau migrasi. Reading teks keseharian/kantor dan Writing Task 1 berupa menulis surat.
                </p>
              </button>
            </div>
          </div>
        )}

        {/* Step 3: API Key & Model */}
        {step === 3 && (
          <div className="space-y-3.5 text-xs sm:text-sm">
            {serverStatus.serverKeyConfigured ? (
              <div className="ios-glass-soft space-y-3 rounded-2xl border-[#d4a574]/35 p-4">
                <p className="text-xs leading-relaxed text-slate-200">
                  {serverStatus.unlocked
                    ? 'AI Server sudah terbuka dan aman dipakai tanpa memasukkan API Key.'
                    : 'Masukkan Passcode rahasia untuk mengaktifkan AI (API Key tersimpan aman di server).'}
                </p>
                {!serverStatus.unlocked && (
                  <div className="flex gap-2">
                    <input
                      type="password"
                      value={passcode}
                      onChange={(e) => setPasscode(e.target.value)}
                      placeholder="Masukkan Passcode..."
                      className="flex-1 rounded-xl border border-white/15 bg-black/30 px-3 py-2 text-xs text-white outline-none focus:border-[#d4a574]"
                    />
                    <button
                      type="button"
                      disabled={testing || !passcode.trim()}
                      onClick={handleUnlock}
                      className="rounded-xl bg-[#d4a574] px-4 py-2 text-xs font-semibold text-[#0c0f14] disabled:opacity-50"
                    >
                      {testing ? '...' : 'Buka AI'}
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <>
                <p className="text-xs leading-relaxed text-slate-300">
                  21 paket latihan bawaan langsung bisa dipakai tanpa API Key. Isi API Key NusaGate jika ingin koreksi Writing/Speaking otomatis dan soal baru tak terbatas.
                </p>

                <label className="block space-y-1">
                  <span className="text-xs text-slate-300">Base URL (OpenAI-Compatible)</span>
                  <input
                    type="url"
                    value={form.baseUrl}
                    onChange={(e) => setForm({ ...form, baseUrl: e.target.value })}
                    className="w-full rounded-xl border border-white/15 bg-black/30 px-3 py-2 font-mono text-xs text-white outline-none focus:border-[#d4a574]"
                  />
                </label>

                <label className="block space-y-1">
                  <span className="text-xs text-slate-300">API Key (opsional saat ini)</span>
                  <input
                    type="password"
                    value={form.apiKey}
                    onChange={(e) => setForm({ ...form, apiKey: e.target.value })}
                    placeholder="sk-... (disimpan lokal di browser ini)"
                    className="w-full rounded-xl border border-white/15 bg-black/30 px-3 py-2 font-mono text-xs text-white outline-none focus:border-[#d4a574]"
                  />
                </label>
              </>
            )}

            <div className="grid gap-2 sm:grid-cols-2">
              <button
                type="button"
                onClick={() =>
                  setForm({
                    ...form,
                    generatorModel: 'gpt-6-luna',
                    graderModel: 'deepseek-v4.1-flash',
                  })
                }
                className={`rounded-xl border p-3 text-left text-xs transition ${
                  form.generatorModel === 'gpt-6-luna' &&
                  form.graderModel === 'deepseek-v4.1-flash'
                    ? 'border-[#d4a574] bg-[#d4a574]/10'
                    : 'border-white/10 bg-white/[0.03]'
                }`}
              >
                <p className="font-semibold text-white">Preset Seimbang (Disarankan)</p>
                <p className="mt-0.5 text-[11px] text-slate-400">
                  Soal: gpt-6-luna · Koreksi: deepseek-v4.1-flash
                </p>
              </button>

              <button
                type="button"
                onClick={() =>
                  setForm({
                    ...form,
                    generatorModel: 'gpt-6-luna',
                    graderModel: 'glm-5.3-flash',
                  })
                }
                className={`rounded-xl border p-3 text-left text-xs transition ${
                  form.graderModel === 'glm-5.3-flash'
                    ? 'border-[#d4a574] bg-[#d4a574]/10'
                    : 'border-white/10 bg-white/[0.03]'
                }`}
              >
                <p className="font-semibold text-white">Preset Output Hemat</p>
                <p className="mt-0.5 text-[11px] text-slate-400">
                  Soal: gpt-6-luna · Koreksi: glm-5.3-flash
                </p>
              </button>
            </div>

            {(form.apiKey.trim() || serverStatus.unlocked || testStatus) && (
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-3">
                  {(form.apiKey.trim() || serverStatus.unlocked) && (
                    <button
                      type="button"
                      disabled={testing}
                      onClick={handleTestAI}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 px-3.5 py-2 text-xs font-medium text-white hover:bg-white/20"
                    >
                      {testing && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                      Test & Muat Model
                    </button>
                  )}
                  {testStatus && (
                    <span
                      className={`text-xs ${
                        testStatus.ok ? 'text-[#8ed0a4]' : 'text-rose-300'
                      }`}
                    >
                      {testStatus.msg}
                    </span>
                  )}
                </div>

                {availableModels.length > 0 && (
                  <div className="ios-glass-soft grid gap-2.5 rounded-2xl p-3 sm:grid-cols-2">
                    {(
                      [
                        {
                          field: 'generatorModel' as const,
                          label: `Generator Model (${availableModels.length} tersedia)`,
                        },
                        { field: 'graderModel' as const, label: 'Grader Model' },
                      ]
                    ).map(({ field, label }) => (
                      <label key={field} className="block space-y-1">
                        <span className="text-[11px] font-medium text-slate-300">
                          {label}
                        </span>
                        <select
                          value={form[field]}
                          onChange={(e) => setForm({ ...form, [field]: e.target.value })}
                          className="w-full rounded-xl border border-white/15 bg-[#161d27] px-2.5 py-1.5 font-mono text-xs text-white outline-none"
                        >
                          {availableModels.map((id) => (
                            <option key={id} value={id}>
                              {id}
                            </option>
                          ))}
                        </select>
                      </label>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {/* Step 4: Safari Audio & Mic Check */}
        {step === 4 && (
          <div className="space-y-4">
            <p className="text-xs leading-relaxed text-slate-300 sm:text-sm">
              Khusus di iPhone, iPad, atau Mac Safari, pastikan suara browser tidak dalam mode silent agar Listening dan Speaking Examiner terdengar jelas.
            </p>

            <div className="ios-glass-soft space-y-3 rounded-2xl p-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold text-white">Cek Suara Listening</p>
                  <p className="text-[11px] text-slate-400">
                    Aksen aktif: {form.preferredAccent}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleTestVoice}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#5c8d6d] px-4 py-2 text-xs font-semibold text-[#0c0f14] hover:brightness-110"
                >
                  <Volume2 className="h-4 w-4" />
                  {voiceTested ? 'Putar Ulang Suara' : 'Test Suara British'}
                </button>
              </div>
            </div>

            <div className="ios-glass-soft rounded-2xl p-4 text-xs leading-relaxed text-slate-300">
              <p className="font-semibold text-[#d4a574]">Tips Speaking di Safari:</p>
              <p className="mt-1">
                Klik tombol <strong>Speak (Mic)</strong> untuk bicara. Jika sedang di tempat ramai atau suara terpotong, jawaban bisa langsung diedit atau diketik manual sebelum dikirim.
              </p>
            </div>
          </div>
        )}

        {/* Footer Controls */}
        <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
          {step > 1 ? (
            <button
              type="button"
              onClick={() => setStep((s) => (s - 1) as 1 | 2 | 3 | 4)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 px-3.5 py-2 text-xs font-medium text-white hover:bg-white/20"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Kembali
            </button>
          ) : (
            <button
              type="button"
              onClick={finishWizard}
              className="text-xs text-slate-400 hover:text-white"
            >
              Lewati panduan
            </button>
          )}

          {step < 4 ? (
            <button
              type="button"
              onClick={() => setStep((s) => (s + 1) as 1 | 2 | 3 | 4)}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#d4a574] px-4 py-2 text-xs font-semibold text-[#0c0f14] hover:brightness-110"
            >
              Lanjut
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          ) : (
            <button
              type="button"
              onClick={finishWizard}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#d4a574] px-5 py-2 text-xs font-semibold text-[#0c0f14] hover:brightness-110"
            >
              <Check className="h-3.5 w-3.5" />
              Mulai Belajar
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
