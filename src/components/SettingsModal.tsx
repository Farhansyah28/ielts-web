'use client';

import { useEffect, useState } from 'react';
import {
  getServerAIStatus,
  lockServerAI,
  ServerAIStatus,
  testAndFetchModels,
  unlockServerAI,
} from '@/lib/ai-client';
import {
  exportAllData,
  importAllData,
  NUSAGATE_MODELS,
  saveSettings,
  syncFromServer,
} from '@/lib/storage';
import { AISettings, ExamMode } from '@/lib/types';
import { Check, Download, Loader2, Lock, Unlock, Upload, X } from 'lucide-react';

interface SettingsModalProps {
  settings: AISettings;
  mode: ExamMode;
  onModeChange: (mode: ExamMode) => void;
  onSave: (next: AISettings) => void;
  onClose: () => void;
  onDataChanged: () => void;
  onOpenWizard: () => void;
}

export function SettingsModal({
  settings,
  mode,
  onModeChange,
  onSave,
  onClose,
  onDataChanged,
  onOpenWizard,
}: SettingsModalProps) {
  const [form, setForm] = useState<AISettings>(settings);
  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState<{ ok: boolean; msg: string } | null>(
    null
  );
  const [serverStatus, setServerStatus] = useState<ServerAIStatus>({
    serverKeyConfigured: false,
    unlocked: false,
    passcodeConfigured: false,
    syncAuthorized: false,
  });
  const [passcode, setPasscode] = useState('');
  const [unlocking, setUnlocking] = useState(false);
  const [availableModels, setAvailableModels] = useState<string[]>([]);
  const [showByokOverride, setShowByokOverride] = useState(
    Boolean(settings.apiKey.trim())
  );

  useEffect(() => {
    getServerAIStatus().then(setServerStatus);
  }, []);

  const handleUnlock = async () => {
    setUnlocking(true);
    setTestResult(null);
    try {
      await unlockServerAI(passcode);
      const nextStatus = await getServerAIStatus();
      setServerStatus(nextStatus);
      setPasscode('');
      await syncFromServer();
      onDataChanged();
      setTestResult({
        ok: true,
        msg: nextStatus.serverKeyConfigured
          ? 'Server AI & SQLite Sync aktif (Data tersimpan di server).'
          : 'SQLite Sync server aktif.',
      });
    } catch (err) {
      setTestResult({
        ok: false,
        msg: err instanceof Error ? err.message : 'Passcode salah.',
      });
    } finally {
      setUnlocking(false);
    }
  };

  const handleLock = async () => {
    await lockServerAI();
    const nextStatus = await getServerAIStatus();
    setServerStatus(nextStatus);
    onDataChanged();
  };

  const handleSave = () => {
    saveSettings(form);
    onSave(form);
    onClose();
  };

  const handleTest = async () => {
    setTesting(true);
    setTestResult(null);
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
      setTestResult({
        ok: true,
        msg:
          res.models.length > 0
            ? `Connected (${res.models.length} model tersedia): "${res.reply}"`
            : `Connected: "${res.reply}"`,
      });
    } catch (err) {
      setTestResult({
        ok: false,
        msg: err instanceof Error ? err.message : 'Koneksi gagal.',
      });
    } finally {
      setTesting(false);
    }
  };

  const handleExport = () => {
    const json = exportAllData();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `edinburgh-ielts-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    if (importAllData(text)) {
      onDataChanged();
      setTestResult({ ok: true, msg: 'Backup progress & notebook berhasil di-import.' });
    } else {
      setTestResult({ ok: false, msg: 'File JSON backup tidak valid.' });
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-3 backdrop-blur-md sm:p-4">
      <div className="ios-glass max-h-[90dvh] w-full max-w-xl overflow-y-auto rounded-3xl p-5 sm:p-6">
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-white">
              AI & Studio Settings
            </h3>
            <p className="text-xs text-slate-400">
              OpenAI-compatible endpoint (Default: NusaGate)
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full bg-white/10 p-2 text-slate-300 hover:bg-white/20"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-3.5 text-xs sm:text-sm">
          <div className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5">
            <span className="text-xs font-medium text-slate-300">IELTS Track</span>
            <div className="ios-pill grid grid-cols-2 rounded-xl p-0.5 text-xs font-semibold">
              {(['academic', 'general'] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => onModeChange(m)}
                  className={`rounded-lg px-3 py-1 capitalize transition ${
                    mode === m
                      ? 'bg-[#d4a373] text-[#0d1117]'
                      : 'text-slate-300 hover:text-white'
                  }`}
                >
                  {m === 'academic' ? 'Academic' : 'General'}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block space-y-1">
              <span className="text-xs text-slate-300">Learner Name</span>
              <input
                type="text"
                value={form.learnerName}
                onChange={(e) => setForm({ ...form, learnerName: e.target.value })}
                className="w-full rounded-xl border border-white/15 bg-black/30 px-3 py-2 text-white outline-none focus:border-[#d4a373]"
              />
            </label>
            <label className="block space-y-1">
              <span className="text-xs text-slate-300">Target IELTS Band</span>
              <input
                type="number"
                step="0.5"
                min="5"
                max="9"
                value={form.targetBand}
                onChange={(e) =>
                  setForm({ ...form, targetBand: Number(e.target.value) || 7.5 })
                }
                className="w-full rounded-xl border border-white/15 bg-black/30 px-3 py-2 text-white outline-none focus:border-[#d4a373]"
              />
            </label>
          </div>

          {(serverStatus.serverKeyConfigured || serverStatus.passcodeConfigured || serverStatus.syncAuthorized) && (
            <div className="ios-glass-soft space-y-2.5 rounded-2xl border-[#d4a373]/30 p-3.5">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-white">
                  {serverStatus.unlocked || serverStatus.syncAuthorized ? (
                    <Unlock className="h-3.5 w-3.5 text-[#68a37d]" />
                  ) : (
                    <Lock className="h-3.5 w-3.5 text-[#d4a373]" />
                  )}
                  {serverStatus.serverKeyConfigured
                    ? 'Server AI Key & SQLite Sync Aktif'
                    : 'Server SQLite Sync (Cross-Device)'}
                </span>
                {(serverStatus.unlocked || serverStatus.syncAuthorized) &&
                  serverStatus.passcodeConfigured && (
                  <button
                    type="button"
                    onClick={handleLock}
                    className="rounded-lg bg-white/10 px-2.5 py-1 text-[11px] text-slate-300 hover:bg-white/20"
                  >
                    Lock
                  </button>
                )}
              </div>

              {!(serverStatus.unlocked || serverStatus.syncAuthorized) &&
                serverStatus.passcodeConfigured && (
                <div className="flex gap-2">
                  <input
                    type="password"
                    value={passcode}
                    onChange={(e) => setPasscode(e.target.value)}
                    placeholder="Masukkan Passcode..."
                    className="flex-1 rounded-xl border border-white/15 bg-black/30 px-3 py-1.5 text-xs text-white outline-none focus:border-[#d4a373]"
                  />
                  <button
                    type="button"
                    disabled={unlocking || !passcode.trim()}
                    onClick={handleUnlock}
                    className="rounded-xl bg-[#d4a373] px-3.5 py-1.5 text-xs font-semibold text-[#0d1117] disabled:opacity-50"
                  >
                    {unlocking ? '...' : 'Unlock'}
                  </button>
                </div>
              )}
            </div>
          )}

          {serverStatus.unlocked && !showByokOverride ? (
            <div className="ios-glass-soft flex flex-wrap items-center justify-between gap-2 rounded-2xl border-[#68a37d]/30 px-3.5 py-2.5 text-xs">
              <span className="text-[#9ae6b4]">
                Memakai Server AI Key (API Key pribadi tidak perlu diisi).
              </span>
              <button
                type="button"
                onClick={() => setShowByokOverride(true)}
                className="text-[11px] font-medium text-slate-300 underline hover:text-white"
              >
                Pakai API Key sendiri (opsional)
              </button>
            </div>
          ) : (
            <>
              {serverStatus.unlocked && (
                <div className="flex items-center justify-between text-[11px] text-slate-400">
                  <span>Override BYOK (opsional — kosongkan API Key untuk pakai Server Key)</span>
                  <button
                    type="button"
                    onClick={() => {
                      setForm((prev) => ({ ...prev, apiKey: '' }));
                      setShowByokOverride(false);
                    }}
                    className="font-medium text-[#9ae6b4] hover:underline"
                  >
                    Pakai Server AI Key
                  </button>
                </div>
              )}

              <label className="block space-y-1">
                <span className="text-xs text-slate-300">OpenAI-Compatible Base URL</span>
                <input
                  type="url"
                  value={form.baseUrl}
                  onChange={(e) => setForm({ ...form, baseUrl: e.target.value })}
                  placeholder="https://api.nusagate.com/v1"
                  className="w-full rounded-xl border border-white/15 bg-black/30 px-3 py-2 font-mono text-xs text-white outline-none focus:border-[#d4a373]"
                />
              </label>

              <label className="block space-y-1">
                <span className="text-xs text-slate-300">
                  API Key (disimpan lokal di browser)
                </span>
                <input
                  type="password"
                  value={form.apiKey}
                  onChange={(e) => setForm({ ...form, apiKey: e.target.value })}
                  placeholder="sk-..."
                  className="w-full rounded-xl border border-white/15 bg-black/30 px-3 py-2 font-mono text-xs text-white outline-none focus:border-[#d4a373]"
                />
              </label>
            </>
          )}

          <div className="grid gap-3 sm:grid-cols-2">
            {(
              [
                {
                  field: 'generatorModel' as const,
                  label: 'Generator & Speaking Model (Cepat/Murah)',
                },
                {
                  field: 'graderModel' as const,
                  label: 'Writing & Review Grader Model',
                },
              ]
            ).map(({ field, label }) => (
              <label key={field} className="block space-y-1">
                <span className="text-xs text-slate-300">{label}</span>
                {availableModels.length > 0 && (
                  <select
                    value={availableModels.includes(form[field]) ? form[field] : ''}
                    onChange={(e) => {
                      if (e.target.value) setForm({ ...form, [field]: e.target.value });
                    }}
                    className="w-full rounded-xl border border-[#d4a373]/40 bg-[#161d27] px-3 py-2 font-mono text-xs text-white outline-none"
                  >
                    <option value="">-- Pilih dari {availableModels.length} model --</option>
                    {availableModels.map((id) => (
                      <option key={id} value={id}>
                        {id}
                      </option>
                    ))}
                  </select>
                )}
                <input
                  list="provider-models"
                  value={form[field]}
                  onChange={(e) => setForm({ ...form, [field]: e.target.value })}
                  className="w-full rounded-xl border border-white/15 bg-black/30 px-3 py-2 font-mono text-xs text-white outline-none focus:border-[#d4a373]"
                />
              </label>
            ))}
          </div>

          <datalist id="provider-models">
            {availableModels.length > 0
              ? availableModels.map((id) => (
                  <option key={id} value={id}>
                    {id}
                  </option>
                ))
              : NUSAGATE_MODELS.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.label} — {m.hint}
                  </option>
                ))}
          </datalist>

          <div className="ios-glass-soft rounded-2xl p-3 text-[11px] text-slate-300">
            <p className="mb-1 font-semibold text-[#d4a373]">Preset NusaGate Murah:</p>
            <ul className="space-y-0.5">
              {NUSAGATE_MODELS.slice(0, 3).map((m) => (
                <li key={m.id}>
                  <code className="text-white">{m.id}</code> — {m.hint}
                </li>
              ))}
            </ul>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block space-y-1">
              <span className="text-xs text-slate-300">Voice Accent</span>
              <select
                value={form.preferredAccent}
                onChange={(e) =>
                  setForm({
                    ...form,
                    preferredAccent: e.target.value as AISettings['preferredAccent'],
                  })
                }
                className="w-full rounded-xl border border-white/15 bg-[#161d27] px-3 py-2 text-xs text-white outline-none"
              >
                <option value="en-GB">British / Scottish (en-GB)</option>
                <option value="en-AU">Australian (en-AU)</option>
                <option value="en-US">American (en-US)</option>
              </select>
            </label>

            <label className="block space-y-1">
              <span className="text-xs text-slate-300">
                Speech Speed ({form.speakingSpeed.toFixed(2)}x)
              </span>
              <input
                type="range"
                min="0.8"
                max="1.15"
                step="0.02"
                value={form.speakingSpeed}
                onChange={(e) =>
                  setForm({ ...form, speakingSpeed: Number(e.target.value) })
                }
                className="mt-2 w-full accent-[#d4a373]"
              />
            </label>
          </div>

          {testResult && (
            <div
              className={`rounded-xl px-3 py-2 text-xs ${
                testResult.ok
                  ? 'bg-[#68a37d]/20 text-[#9ae6b4]'
                  : 'bg-rose-500/20 text-rose-300'
              }`}
            >
              {testResult.msg}
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3">
            <div className="flex gap-2">
              <button
                type="button"
                onClick={handleExport}
                className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 px-3 py-2 text-xs text-slate-200 hover:bg-white/20"
              >
                <Download className="h-3.5 w-3.5" />
                Backup JSON
              </button>
              <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-white/10 px-3 py-2 text-xs text-slate-200 hover:bg-white/20">
                <Upload className="h-3.5 w-3.5" />
                Restore
                <input
                  type="file"
                  accept="application/json"
                  onChange={handleImport}
                  className="hidden"
                />
              </label>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenWizard();
                }}
                className="rounded-xl bg-white/10 px-3 py-2 text-xs text-[#d4a373] hover:bg-white/20"
              >
                Setup Wizard
              </button>
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                disabled={testing}
                onClick={handleTest}
                className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 px-3.5 py-2 text-xs font-medium text-white hover:bg-white/20"
              >
                {testing && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                Test & Muat Model
              </button>
              <button
                type="button"
                onClick={handleSave}
                className="inline-flex items-center gap-1.5 rounded-xl bg-[#d4a373] px-4 py-2 text-xs font-semibold text-[#0d1117] hover:brightness-110"
              >
                <Check className="h-3.5 w-3.5" />
                Save
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
