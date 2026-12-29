import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ACCOUNT_BUNDLES,
  DEFAULT_VALUE_PROP,
  PERSONA_PROFILES,
} from '../data/fixtures';
import type {
  DensityMode,
  OutreachTouch,
  RecencyWindow,
  SignalType,
  ThemeMode,
  ValuePropConfig,
} from '../types/domain';
import {
  computeGroundingScore,
  countUnacknowledgedFlags,
  evaluateSequenceCritic,
} from '../services/criticService';
import {
  downloadTextFile,
  formatSequenceCsv,
  formatSequenceMarkdown,
} from '../services/exportService';
import { generateDeterministicSequence } from '../services/sequenceService';
import { filterAndRankSignals, getNegativeSignals } from '../services/signalService';

function getInitialTheme(): ThemeMode {
  try {
    const saved = localStorage.getItem('signal-atelier-theme');
    if (saved === 'dark' || saved === 'light') return saved;
  } catch {
    // ignore storage errors
  }
  return 'light';
}

function getInitialDensity(): DensityMode {
  try {
    const saved = localStorage.getItem('signal-atelier-density');
    if (saved === 'compact' || saved === 'comfortable') return saved;
  } catch {
    // ignore storage errors
  }
  return 'comfortable';
}

export function useWorkbench() {
  const [selectedTicker, setSelectedTicker] = useState<string>(ACCOUNT_BUNDLES[0]?.ticker ?? 'SNOW');
  const [tickerQuery, setTickerQuery] = useState<string>('');
  const [signalTypeFilter, setSignalTypeFilter] = useState<SignalType | 'all'>('all');
  const [recencyWindow, setRecencyWindow] = useState<RecencyWindow>(90);
  const [selectedPersonaId, setSelectedPersonaId] = useState<string>(PERSONA_PROFILES[0]?.id ?? 'vp_eng');
  const [skepticalMode, setSkepticalMode] = useState<boolean>(false);
  const [valueProp, setValueProp] = useState<ValuePropConfig>(DEFAULT_VALUE_PROP);
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [density, setDensity] = useState<DensityMode>(getInitialDensity);
  const [copiedState, setCopiedState] = useState<boolean>(false);
  const [valuePropModalOpen, setValuePropModalOpen] = useState<boolean>(false);

  const searchInputRef = useRef<HTMLInputElement | null>(null);

  const activeBundle = useMemo(
    () => ACCOUNT_BUNDLES.find((b) => b.ticker === selectedTicker) ?? ACCOUNT_BUNDLES[0]!,
    [selectedTicker]
  );

  const activePersona = useMemo(
    () => PERSONA_PROFILES.find((p) => p.id === selectedPersonaId) ?? PERSONA_PROFILES[0]!,
    [selectedPersonaId]
  );

  const filteredSignals = useMemo(
    () => filterAndRankSignals(activeBundle.signals, signalTypeFilter, recencyWindow),
    [activeBundle.signals, signalTypeFilter, recencyWindow]
  );

  const negativeSignals = useMemo(
    () => getNegativeSignals(activeBundle.signals),
    [activeBundle.signals]
  );

  const [touches, setTouches] = useState<OutreachTouch[]>(() =>
    generateDeterministicSequence(
      activeBundle,
      filteredSignals,
      activePersona,
      valueProp,
      skepticalMode
    )
  );

  const [activeTouchIndex, setActiveTouchIndex] = useState<number>(0);
  const [inspectedSignalId, setInspectedSignalId] = useState<string | null>(
    activeBundle.signals[0]?.id ?? null
  );
  const [pulseSignalKey, setPulseSignalKey] = useState<number>(0);

  // Regenerate deterministic sequence when account, persona, skeptical mode, or valueProp changes
  useEffect(() => {
    const next = generateDeterministicSequence(
      activeBundle,
      filteredSignals,
      activePersona,
      valueProp,
      skepticalMode
    );
    setTouches(next);
    setActiveTouchIndex(0);
    setInspectedSignalId(filteredSignals[0]?.id ?? activeBundle.signals[0]?.id ?? null);
  }, [activeBundle, activePersona, skepticalMode, valueProp, recencyWindow, signalTypeFilter, filteredSignals]);

  // Sync theme & density to document root
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      root.setAttribute('data-theme', 'dark');
    } else {
      root.classList.remove('dark');
      root.setAttribute('data-theme', 'light');
    }
    try {
      localStorage.setItem('signal-atelier-theme', theme);
    } catch {
      // ignore
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute('data-density', density);
    try {
      localStorage.setItem('signal-atelier-density', density);
    } catch {
      // ignore
    }
  }, [density]);

  const groundingScore = useMemo(() => computeGroundingScore(touches), [touches]);
  const unacknowledgedFlags = useMemo(() => countUnacknowledgedFlags(touches), [touches]);

  const inspectSignal = useCallback((signalId: string) => {
    setInspectedSignalId(signalId);
    setPulseSignalKey((k) => k + 1);
  }, []);

  const updateTouchField = useCallback(
    (touchId: string, field: 'subjectOrHook' | 'body', value: string) => {
      setTouches((prev) =>
        evaluateSequenceCritic(
          prev.map((t) => (t.id === touchId ? { ...t, [field]: value } : t)),
          activeBundle.signals,
          valueProp
        )
      );
    },
    [activeBundle.signals, valueProp]
  );

  const toggleTouchSignalLink = useCallback(
    (touchId: string, signalId: string) => {
      setTouches((prev) =>
        evaluateSequenceCritic(
          prev.map((t) => {
            if (t.id !== touchId) return t;
            const exists = t.linkedSignalIds.includes(signalId);
            const nextIds = exists
              ? t.linkedSignalIds.filter((id) => id !== signalId)
              : [...t.linkedSignalIds, signalId];
            return { ...t, linkedSignalIds: nextIds };
          }),
          activeBundle.signals,
          valueProp
        )
      );
      inspectSignal(signalId);
    },
    [activeBundle.signals, valueProp, inspectSignal]
  );

  const acknowledgeFlag = useCallback((touchId: string) => {
    setTouches((prev) =>
      prev.map((t) => (t.id === touchId ? { ...t, flaggedAcknowledged: true } : t))
    );
  }, []);

  const copyMarkdown = useCallback(async () => {
    if (unacknowledgedFlags > 0) return;
    const md = formatSequenceMarkdown(activeBundle, activePersona, touches, groundingScore);
    try {
      await navigator.clipboard.writeText(md);
      setCopiedState(true);
      window.setTimeout(() => setCopiedState(false), 1600);
    } catch {
      // fallback if clipboard API unavailable
    }
  }, [activeBundle, activePersona, touches, groundingScore, unacknowledgedFlags]);

  const exportCsv = useCallback(() => {
    if (unacknowledgedFlags > 0) return;
    const csv = formatSequenceCsv(activeBundle, activePersona, touches);
    downloadTextFile(
      `${activeBundle.ticker.toLowerCase()}-${activePersona.id}-sequence.csv`,
      csv,
      'text/csv;charset=utf-8;'
    );
  }, [activeBundle, activePersona, touches, unacknowledgedFlags]);

  const resetToFixtures = useCallback(() => {
    setSignalTypeFilter('all');
    setRecencyWindow(90);
    setSkepticalMode(false);
    setValueProp(DEFAULT_VALUE_PROP);
    const fresh = generateDeterministicSequence(
      activeBundle,
      activeBundle.signals,
      activePersona,
      DEFAULT_VALUE_PROP,
      false
    );
    setTouches(fresh);
    setActiveTouchIndex(0);
    setInspectedSignalId(activeBundle.signals[0]?.id ?? null);
  }, [activeBundle, activePersona]);

  // Keyboard ergonomics per design.md: J/K step signals, 1-5 jump touches, Cmd/Ctrl+Shift+C copy, / focus search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const isTyping =
        target !== null &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable);

      if ((e.metaKey || e.ctrlKey) && e.shiftKey && e.key.toLowerCase() === 'c') {
        e.preventDefault();
        void copyMarkdown();
        return;
      }

      if (isTyping) return;

      if (e.key === '/') {
        e.preventDefault();
        searchInputRef.current?.focus();
        return;
      }

      if (e.key === 'j' || e.key === 'J' || e.key === 'k' || e.key === 'K') {
        if (filteredSignals.length === 0) return;
        e.preventDefault();
        const currentIdx = filteredSignals.findIndex((s) => s.id === inspectedSignalId);
        const delta = e.key.toLowerCase() === 'j' ? 1 : -1;
        const nextIdx =
          currentIdx === -1
            ? 0
            : (currentIdx + delta + filteredSignals.length) % filteredSignals.length;
        const nextSig = filteredSignals[nextIdx];
        if (nextSig) inspectSignal(nextSig.id);
        return;
      }

      if (e.key >= '1' && e.key <= '5') {
        const idx = Number(e.key) - 1;
        if (idx >= 0 && idx < touches.length) {
          e.preventDefault();
          setActiveTouchIndex(idx);
          const linked = touches[idx]?.linkedSignalIds[0];
          if (linked) inspectSignal(linked);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [copyMarkdown, filteredSignals, inspectedSignalId, inspectSignal, touches]);

  const inspectedSignal = useMemo(
    () =>
      activeBundle.signals.find((s) => s.id === inspectedSignalId) ??
      activeBundle.signals[0] ??
      null,
    [activeBundle.signals, inspectedSignalId]
  );

  return {
    accounts: ACCOUNT_BUNDLES,
    personas: PERSONA_PROFILES,
    activeBundle,
    activePersona,
    filteredSignals,
    negativeSignals,
    touches,
    activeTouchIndex,
    setActiveTouchIndex,
    inspectedSignal,
    pulseSignalKey,
    inspectSignal,
    selectedTicker,
    setSelectedTicker,
    tickerQuery,
    setTickerQuery,
    signalTypeFilter,
    setSignalTypeFilter,
    recencyWindow,
    setRecencyWindow,
    selectedPersonaId,
    setSelectedPersonaId,
    skepticalMode,
    setSkepticalMode,
    valueProp,
    setValueProp,
    valuePropModalOpen,
    setValuePropModalOpen,
    theme,
    toggleTheme: () => setTheme((t) => (t === 'light' ? 'dark' : 'light')),
    density,
    setDensity,
    groundingScore,
    unacknowledgedFlags,
    copiedState,
    copyMarkdown,
    exportCsv,
    resetToFixtures,
    updateTouchField,
    toggleTouchSignalLink,
    acknowledgeFlag,
    searchInputRef,
  };
}

