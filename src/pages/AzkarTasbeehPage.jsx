import React, { useState } from 'react';
import {
  RotateCcw,
  Volume2,
  VolumeX,
  Vibrate,
  CheckCircle2,
  Sparkles,
  Sun,
  Moon,
  Plus,
} from 'lucide-react';
import { DAILY_AZKAR, TASBEEH_PRESETS } from '../data/azkarData';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { ConfirmModal } from '../components/common/ConfirmModal';
import { AudioControlsBar } from '../components/common/AudioControlsBar';

export function AzkarTasbeehPage({
  language,
  audio,
  tasbeehTotal,
  onIncrementTotal,
}) {
  const [activeTab, setActiveTab] = useState('tasbeeh'); // 'tasbeeh' | 'azkar'
  const [zikrFilter, setZikrFilter] = useState('all'); // 'all' | 'morning' | 'evening' | 'anytime'

  // Digital Tasbeeh Persistent State
  const [selectedPresetId, setSelectedPresetId] = useLocalStorage(
    'noor_tasbeeh_preset',
    TASBEEH_PRESETS[0].id
  );
  const [customZikr, setCustomZikr] = useLocalStorage('noor_tasbeeh_custom', '');
  const [count, setCount] = useLocalStorage('noor_tasbeeh_count', 0);
  const [target, setTarget] = useLocalStorage('noor_tasbeeh_target', 33);
  const [rounds, setRounds] = useLocalStorage('noor_tasbeeh_rounds', 0);
  const [soundEnabled, setSoundEnabled] = useLocalStorage('noor_tasbeeh_sound', true);
  const [vibrateEnabled, setVibrateEnabled] = useLocalStorage('noor_tasbeeh_vibrate', true);
  const [showResetModal, setShowResetModal] = useState(false);

  // Morning & Evening Azkar remaining counts persisted in localStorage
  const [azkarRemaining, setAzkarRemaining] = useLocalStorage('noor_azkar_remaining', {});

  const showUrdu = language === 'both' || language === 'ur';
  const showEn = language === 'both' || language === 'en';

  const currentPreset =
    TASBEEH_PRESETS.find((p) => p.id === selectedPresetId) || TASBEEH_PRESETS[0];

  const progressRatio = Math.min(count / Math.max(target, 1), 1);
  const ringRadius = 86;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringOffset = ringCircumference * (1 - progressRatio);

  const handleTasbeehTap = () => {
    const next = count + 1;
    onIncrementTotal(1);

    if (vibrateEnabled && typeof navigator !== 'undefined' && navigator.vibrate) {
      navigator.vibrate(next >= target ? [35, 35, 50] : 20);
    }

    if (next >= target) {
      if (soundEnabled) audio.playChimeTone();
      setRounds((r) => r + 1);
      setCount(0);
    } else {
      if (soundEnabled) audio.playClickTone();
      setCount(next);
    }
  };

  const handleSelectPreset = (preset) => {
    setSelectedPresetId(preset.id);
    setCustomZikr('');
    setTarget(preset.defaultTarget);
    setCount(0);
  };

  const handleConfirmReset = () => {
    setCount(0);
    setRounds(0);
    setShowResetModal(false);
  };

  const getRemainingForZikr = (zikr) => {
    const stored = azkarRemaining[zikr.id];
    return typeof stored === 'number' ? stored : zikr.targetCount;
  };

  const handleDecrementZikr = (zikr) => {
    const currentRem = getRemainingForZikr(zikr);
    if (currentRem <= 0) return;
    const nextRem = currentRem - 1;
    onIncrementTotal(1);

    if (soundEnabled) {
      if (nextRem === 0) audio.playChimeTone();
      else audio.playClickTone();
    }
    if (vibrateEnabled && typeof navigator !== 'undefined' && navigator.vibrate) {
      navigator.vibrate(nextRem === 0 ? [30, 30, 50] : 15);
    }

    setAzkarRemaining((prev) => ({
      ...prev,
      [zikr.id]: nextRem,
    }));
  };

  const handleResetZikr = (zikr) => {
    setAzkarRemaining((prev) => ({
      ...prev,
      [zikr.id]: zikr.targetCount,
    }));
  };

  const filteredAzkar = DAILY_AZKAR.filter(
    (z) => zikrFilter === 'all' || z.timeOfDay === zikrFilter
  );

  return (
    <div className="space-y-6">
      {/* Header + Sub-Tab Switch */}
      <div className="rounded-2xl border border-ivory-300 bg-white p-5 shadow-sm dark:border-night-border dark:bg-night-card">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-ivory-100">
              Daily Azkar & Digital Tasbeeh
            </h2>
            {showUrdu && (
              <p className="font-urdu-text mt-1 text-base text-emerald-primary dark:text-emerald-300">
                صبح و شام کے مسنون اذکار اور ڈیجیٹل تسبیح کاؤنٹر
              </p>
            )}
          </div>

          <div className="inline-flex rounded-xl border border-ivory-300 bg-ivory-100 p-1 dark:border-night-border dark:bg-night-surface">
            <button
              type="button"
              onClick={() => setActiveTab('tasbeeh')}
              className={`rounded-lg px-4 py-2 text-xs font-bold transition ${
                activeTab === 'tasbeeh'
                  ? 'bg-emerald-primary text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              Digital Tasbeeh
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('azkar')}
              className={`rounded-lg px-4 py-2 text-xs font-bold transition ${
                activeTab === 'azkar'
                  ? 'bg-emerald-primary text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              Morning & Evening Azkar
            </button>
          </div>
        </div>
      </div>

      <AudioControlsBar audio={audio} />

      {/* TAB 1: TACTILE DIGITAL TASBEEH COUNTER */}
      {activeTab === 'tasbeeh' && (
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left: Presets & Settings */}
          <div className="space-y-4 lg:col-span-5">
            <div className="rounded-2xl border border-ivory-300 bg-white p-5 shadow-sm dark:border-night-border dark:bg-night-card">
              <h3 className="text-sm font-extrabold text-slate-900 dark:text-ivory-100">
                Select Preset Zikr • تسبیح منتخب کریں
              </h3>
              <div className="mt-3 grid grid-cols-2 gap-2">
                {TASBEEH_PRESETS.map((preset) => {
                  const active = selectedPresetId === preset.id && !customZikr;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => handleSelectPreset(preset)}
                      className={`rounded-xl border p-3 text-left transition ${
                        active
                          ? 'border-emerald-primary bg-emerald-soft dark:border-emerald-400 dark:bg-emerald-950/50'
                          : 'border-ivory-300 bg-ivory-50 hover:border-emerald-primary/40 dark:border-night-border dark:bg-night-surface'
                      }`}
                    >
                      <div className="font-arabic-naskh text-right text-base font-bold text-emerald-primary dark:text-emerald-300">
                        {preset.arabic}
                      </div>
                      <div className="mt-1 flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-200">
                        <span>{preset.labelEn}</span>
                        <span className="text-[11px] text-slate-400">{preset.defaultTarget}x</span>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Custom Zikr Input */}
              <div className="mt-4">
                <label className="text-xs font-bold text-slate-600 dark:text-slate-300">
                  Or Type Custom Zikr
                </label>
                <input
                  type="text"
                  value={customZikr}
                  onChange={(e) => setCustomZikr(e.target.value)}
                  placeholder="e.g. Ya Hayyu Ya Qayyum"
                  className="mt-1.5 w-full rounded-xl border border-ivory-300 bg-ivory-50 px-3.5 py-2 text-sm text-slate-800 focus:border-emerald-primary focus:outline-none dark:border-night-border dark:bg-night-surface dark:text-ivory-100"
                />
              </div>

              {/* Target Setter */}
              <div className="mt-4">
                <label className="text-xs font-bold text-slate-600 dark:text-slate-300">
                  Target Count (ہدف)
                </label>
                <div className="mt-1.5 flex flex-wrap items-center gap-2">
                  {[33, 99, 100, 1000].map((val) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => setTarget(val)}
                      className={`rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                        target === val
                          ? 'bg-emerald-primary text-white'
                          : 'bg-ivory-200 text-slate-700 dark:bg-night-surface dark:text-slate-300'
                      }`}
                    >
                      {val}
                    </button>
                  ))}
                  <input
                    type="number"
                    min={1}
                    max={100000}
                    value={target}
                    onChange={(e) => setTarget(Math.max(1, Number(e.target.value) || 1))}
                    className="w-20 rounded-xl border border-ivory-300 bg-ivory-50 px-2.5 py-1.5 text-xs font-bold text-slate-800 dark:border-night-border dark:bg-night-surface dark:text-ivory-100"
                    aria-label="Custom target count"
                  />
                </div>
              </div>

              {/* Feedback Toggles */}
              <div className="mt-4 flex flex-wrap gap-2 border-t border-ivory-200 pt-4 dark:border-night-border">
                <button
                  type="button"
                  onClick={() => setSoundEnabled((s) => !s)}
                  className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold ${
                    soundEnabled
                      ? 'border-emerald-primary/40 bg-emerald-soft text-emerald-primary dark:bg-emerald-950/50 dark:text-emerald-300'
                      : 'border-ivory-300 text-slate-500 dark:border-night-border dark:text-slate-400'
                  }`}
                >
                  {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
                  <span>Sound {soundEnabled ? 'On' : 'Off'}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setVibrateEnabled((v) => !v)}
                  className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-semibold ${
                    vibrateEnabled
                      ? 'border-emerald-primary/40 bg-emerald-soft text-emerald-primary dark:bg-emerald-950/50 dark:text-emerald-300'
                      : 'border-ivory-300 text-slate-500 dark:border-night-border dark:text-slate-400'
                  }`}
                >
                  <Vibrate className="h-4 w-4" />
                  <span>Vibration {vibrateEnabled ? 'On' : 'Off'}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right: Tactile Circular Tasbeeh Counter */}
          <div className="flex flex-col items-center justify-center rounded-3xl border border-ivory-300 bg-gradient-to-b from-white to-ivory-50 p-6 shadow-soft dark:border-night-border dark:from-night-card dark:to-night-surface lg:col-span-7 sm:p-8">
            <div className="text-center">
              <p className="font-arabic-display text-3xl font-bold text-emerald-primary dark:text-emerald-300 sm:text-4xl">
                {customZikr.trim() || currentPreset.arabic}
              </p>
              <p className="mt-1 text-xs font-semibold text-slate-500 dark:text-slate-400">
                {customZikr.trim() ? 'Custom Zikr' : currentPreset.labelEn}
              </p>
            </div>

            {/* Interactive SVG Ring + Tap Surface */}
            <button
              type="button"
              onClick={handleTasbeehTap}
              className="group relative my-6 flex h-56 w-56 select-none items-center justify-center rounded-full transition-transform active:scale-95"
              aria-label="Increment Tasbeeh Counter"
            >
              <svg className="absolute inset-0 h-full w-full -rotate-90" viewBox="0 0 200 200">
                <circle
                  cx="100"
                  cy="100"
                  r={ringRadius}
                  fill="none"
                  className="stroke-ivory-300 dark:stroke-night-border"
                  strokeWidth="12"
                />
                <circle
                  cx="100"
                  cy="100"
                  r={ringRadius}
                  fill="none"
                  className="stroke-emerald-primary transition-all duration-200 dark:stroke-emerald-400"
                  strokeWidth="12"
                  strokeLinecap="round"
                  strokeDasharray={ringCircumference}
                  strokeDashoffset={ringOffset}
                />
              </svg>

              <div className="flex h-40 w-40 flex-col items-center justify-center rounded-full bg-white shadow-lg ring-1 ring-ivory-300 transition group-hover:ring-emerald-primary/50 dark:bg-night-card dark:ring-night-border">
                <span className="text-5xl font-extrabold tabular-nums text-slate-900 dark:text-ivory-100">
                  {count}
                </span>
                <span className="mt-1 text-xs font-bold text-gold-warm dark:text-amber-300">
                  / {target}
                </span>
                <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-emerald-soft px-2.5 py-0.5 text-[10px] font-bold uppercase text-emerald-primary dark:bg-emerald-950/60 dark:text-emerald-300">
                  <Plus className="h-3 w-3" /> Tap
                </span>
              </div>
            </button>

            {/* Stats & Reset */}
            <div className="flex w-full max-w-md flex-wrap items-center justify-between gap-3 rounded-2xl border border-ivory-300 bg-white px-5 py-3.5 dark:border-night-border dark:bg-night-card">
              <div>
                <div className="text-[11px] font-semibold text-slate-500">Completed Rounds</div>
                <div className="text-lg font-extrabold text-emerald-primary dark:text-emerald-300">
                  {rounds}
                </div>
              </div>
              <div>
                <div className="text-[11px] font-semibold text-slate-500">Lifetime Zikr</div>
                <div className="text-lg font-extrabold text-gold-warm dark:text-amber-300">
                  {tasbeehTotal}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowResetModal(true)}
                className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs font-bold text-rose-700 hover:bg-rose-100 dark:border-rose-900/40 dark:bg-rose-950/30 dark:text-rose-300"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: MORNING & EVENING AZKAR WITH TAP-TO-DECREMENT */}
      {activeTab === 'azkar' && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'all', label: 'All Azkar', icon: Sparkles },
              { id: 'morning', label: 'Morning (صبح)', icon: Sun },
              { id: 'evening', label: 'Evening (شام)', icon: Moon },
              { id: 'anytime', label: 'After Salah / Anytime', icon: CheckCircle2 },
            ].map((f) => {
              const Icon = f.icon;
              const active = zikrFilter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setZikrFilter(f.id)}
                  className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-bold transition ${
                    active
                      ? 'border-emerald-primary bg-emerald-primary text-white'
                      : 'border-ivory-300 bg-white text-slate-700 dark:border-night-border dark:bg-night-card dark:text-slate-200'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{f.label}</span>
                </button>
              );
            })}
          </div>

          <div className="grid gap-5 lg:grid-cols-2">
            {filteredAzkar.map((zikr) => {
              const remaining = getRemainingForZikr(zikr);
              const done = remaining === 0;
              const pct = Math.round(
                ((zikr.targetCount - remaining) / Math.max(zikr.targetCount, 1)) * 100
              );

              return (
                <article
                  key={zikr.id}
                  className={`flex flex-col justify-between rounded-2xl border p-5 shadow-sm transition ${
                    done
                      ? 'border-emerald-primary/50 bg-emerald-soft/40 dark:border-emerald-500/40 dark:bg-emerald-950/20'
                      : 'border-ivory-300 bg-white dark:border-night-border dark:bg-night-card'
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <span className="rounded-md bg-gold-light px-2.5 py-0.5 text-[10px] font-bold uppercase text-gold-warm dark:bg-amber-900/40 dark:text-amber-300">
                          {zikr.timeOfDay} • {zikr.targetCount}x
                        </span>
                        {showEn && (
                          <h3 className="mt-1.5 text-base font-extrabold text-slate-900 dark:text-ivory-100">
                            {zikr.titleEn}
                          </h3>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() =>
                          audio.playItem({
                            id: zikr.id,
                            arabic: zikr.arabic,
                            label: zikr.titleEn,
                            nameEn: zikr.titleEn,
                            transliteration: zikr.transliteration,
                            english: zikr.english,
                            audioUrl: zikr.audioUrl,
                            speechText: zikr.arabic,
                          })
                        }
                        className="rounded-xl bg-emerald-primary p-2 text-white hover:bg-emerald-deep"
                        title="Listen Zikr"
                        aria-label="Listen Zikr"
                      >
                        <Volume2 className="h-4 w-4" />
                      </button>
                    </div>

                    <p className="font-arabic-display mt-3 rounded-2xl border border-ivory-200 bg-ivory-50 p-4 text-right text-2xl font-bold text-slate-900 dark:border-night-border dark:bg-night-surface dark:text-ivory-100">
                      {zikr.arabic}
                    </p>

                    <div className="mt-3 space-y-1.5">
                      {showEn && (
                        <p className="text-xs text-slate-700 dark:text-slate-300">{zikr.english}</p>
                      )}
                      {showUrdu && (
                        <p className="font-urdu-text text-right text-sm text-slate-800 dark:text-slate-200">
                          {zikr.urdu}
                        </p>
                      )}
                      <p className="text-[11px] font-medium text-emerald-primary dark:text-emerald-300">
                        {zikr.virtueEn}
                      </p>
                    </div>
                  </div>

                  {/* Tap-to-Decrement Counter Bar */}
                  <div className="mt-4 space-y-2 border-t border-ivory-200 pt-3.5 dark:border-night-border">
                    <div className="h-1.5 overflow-hidden rounded-full bg-ivory-200 dark:bg-night-surface">
                      <div
                        className="h-full rounded-full bg-emerald-primary transition-all"
                        style={{ width: `${pct}%` }}
                      />
                    </div>

                    <div className="flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => handleResetZikr(zikr)}
                        className="inline-flex items-center gap-1 rounded-xl border border-ivory-300 px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-ivory-100 dark:border-night-border dark:text-slate-300 dark:hover:bg-night-surface"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                        <span>Reset</span>
                      </button>

                      <button
                        type="button"
                        disabled={done}
                        onClick={() => handleDecrementZikr(zikr)}
                        className={`inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-extrabold transition active:scale-[0.98] ${
                          done
                            ? 'bg-emerald-primary text-white opacity-90'
                            : 'bg-emerald-primary text-white shadow-sm hover:bg-emerald-deep'
                        }`}
                      >
                        {done ? (
                          <>
                            <CheckCircle2 className="h-4 w-4 text-amber-300" />
                            <span>Completed ({zikr.targetCount}x)</span>
                          </>
                        ) : (
                          <span>Tap to Count • {remaining} left</span>
                        )}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}

      {/* Reset Confirmation Modal */}
      <ConfirmModal
        isOpen={showResetModal}
        titleEn="Reset Digital Tasbeeh?"
        titleUr="تسبیح کاؤنٹر صفر کریں؟"
        messageEn="This will reset your current count and completed rounds back to 0. Your lifetime Zikr total will be preserved."
        messageUr="موجودہ تسبیح اور راؤنڈز صفر ہو جائیں گے، تاہم مجموعی ذکر محفوظ رہے گا۔"
        confirmLabel="Yes, Reset"
        cancelLabel="Cancel"
        onConfirm={handleConfirmReset}
        onCancel={() => setShowResetModal(false)}
      />
    </div>
  );
}
