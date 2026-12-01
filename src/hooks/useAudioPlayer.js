import { useState, useRef, useCallback, useEffect } from 'react';

/**
 * Generates subtle Web Audio API feedback tones (used for Tasbeeh tactile clicks
 * and gentle fallback indicators when custom MP3s are not yet uploaded).
 */
export function createAudioFeedback() {
  let ctx = null;

  const getContext = () => {
    if (typeof window === 'undefined') return null;
    if (!ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) ctx = new AudioCtx();
    }
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }
    return ctx;
  };

  const playClickTone = () => {
    const audioCtx = getContext();
    if (!audioCtx) return;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(620, audioCtx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(240, audioCtx.currentTime + 0.045);

    gain.gain.setValueAtTime(0.14, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.05);

    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + 0.055);
  };

  const playChimeTone = () => {
    const audioCtx = getContext();
    if (!audioCtx) return;
    const notes = [523.25, 659.25, 783.99]; // C5 - E5 - G5 soft chord
    notes.forEach((freq, idx) => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      const start = audioCtx.currentTime + idx * 0.08;
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, start);
      gain.gain.setValueAtTime(0.08, start);
      gain.gain.exponentialRampToValueAtTime(0.001, start + 0.35);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start(start);
      osc.stop(start + 0.36);
    });
  };

  return { playClickTone, playChimeTone };
}

const sharedFeedback = createAudioFeedback();

/**
 * Unified Audio Player hook for Noorani Qaida, Makharij, Namaz & Masnoon Duas.
 *
 * Strategy:
 * 1. Attempts HTML5 <audio> playback if `item.audioUrl` is provided.
 * 2. If custom MP3 isn't uploaded yet (or fails to load), seamlessly falls back
 *    to Web Speech API (`ar-SA`) so the app works interactively out of the box.
 * 3. Supports Play, Pause, Stop, Repeat/Loop, Sequence Play, and Speed (0.75x / 1x).
 */
export function useAudioPlayer() {
  const [activeId, setActiveId] = useState(null);
  const [activeItem, setActiveItem] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [isLooping, setIsLooping] = useState(false);
  const [audioMode, setAudioMode] = useState('idle'); // 'custom' | 'tts' | 'tone' | 'idle'

  const audioRef = useRef(null);
  const queueRef = useRef([]);
  const queueIndexRef = useRef(0);
  const timerRef = useRef(null);
  const isLoopingRef = useRef(isLooping);
  const playbackRateRef = useRef(playbackRate);

  useEffect(() => {
    isLoopingRef.current = isLooping;
    if (audioRef.current) {
      audioRef.current.loop = isLooping && queueRef.current.length <= 1;
    }
  }, [isLooping]);

  useEffect(() => {
    playbackRateRef.current = playbackRate;
    if (audioRef.current) {
      audioRef.current.playbackRate = playbackRate;
    }
  }, [playbackRate]);

  const stopAll = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    if (audioRef.current) {
      audioRef.current.onended = null;
      audioRef.current.onerror = null;
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      audioRef.current = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    queueRef.current = [];
    queueIndexRef.current = 0;
    setIsPlaying(false);
    setIsPaused(false);
    setActiveId(null);
    setActiveItem(null);
    setAudioMode('idle');
  }, []);

  const handleTrackComplete = useCallback(
    (playItemInternal) => {
      if (queueRef.current.length > 1) {
        const nextIdx = queueIndexRef.current + 1;
        if (nextIdx < queueRef.current.length) {
          queueIndexRef.current = nextIdx;
          playItemInternal(queueRef.current[nextIdx], true);
          return;
        }
        if (isLoopingRef.current) {
          queueIndexRef.current = 0;
          playItemInternal(queueRef.current[0], true);
          return;
        }
      } else if (isLoopingRef.current && queueRef.current.length === 1) {
        playItemInternal(queueRef.current[0], true);
        return;
      }

      setIsPlaying(false);
      setIsPaused(false);
      setAudioMode('idle');
    },
    []
  );

  const playWithSpeechFallback = useCallback(
    (item, playItemInternal) => {
      const textToSpeak = item.speechText || item.arabic || item.label || '';
      if (typeof window !== 'undefined' && 'speechSynthesis' in window && textToSpeak) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(textToSpeak);
        utterance.lang = item.speechLang || 'ar-SA';
        utterance.rate = playbackRateRef.current === 0.75 ? 0.72 : 0.92;
        utterance.pitch = 1.0;

        const voices = window.speechSynthesis.getVoices();
        const arabicVoice = voices.find((v) => v.lang.toLowerCase().startsWith('ar'));
        if (arabicVoice) {
          utterance.voice = arabicVoice;
        }

        setAudioMode('tts');
        utterance.onend = () => {
          timerRef.current = setTimeout(() => {
            handleTrackComplete(playItemInternal);
          }, 220);
        };
        utterance.onerror = () => {
          handleTrackComplete(playItemInternal);
        };

        window.speechSynthesis.speak(utterance);
      } else {
        // Gentle tone fallback if SpeechSynthesis is unavailable
        setAudioMode('tone');
        sharedFeedback.playChimeTone();
        timerRef.current = setTimeout(() => {
          handleTrackComplete(playItemInternal);
        }, playbackRateRef.current === 0.75 ? 1400 : 1000);
      }
    },
    [handleTrackComplete]
  );

  const playItemInternal = useCallback(
    (item, fromQueue = false) => {
      if (!item) return;

      if (timerRef.current) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
      if (audioRef.current) {
        audioRef.current.onended = null;
        audioRef.current.onerror = null;
        audioRef.current.pause();
        audioRef.current = null;
      }
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }

      if (!fromQueue) {
        queueRef.current = [item];
        queueIndexRef.current = 0;
      }

      setActiveId(item.id);
      setActiveItem(item);
      setIsPlaying(true);
      setIsPaused(false);

      if (item.audioUrl) {
        const audio = new Audio(item.audioUrl);
        audio.playbackRate = playbackRateRef.current;
        audioRef.current = audio;
        setAudioMode('custom');

        audio.onended = () => {
          handleTrackComplete(playItemInternal);
        };
        audio.onerror = () => {
          audioRef.current = null;
          playWithSpeechFallback(item, playItemInternal);
        };

        audio.play().catch(() => {
          audioRef.current = null;
          playWithSpeechFallback(item, playItemInternal);
        });
      } else {
        playWithSpeechFallback(item, playItemInternal);
      }
    },
    [handleTrackComplete, playWithSpeechFallback]
  );

  const playItem = useCallback(
    (item) => {
      playItemInternal(item, false);
    },
    [playItemInternal]
  );

  const playSequence = useCallback(
    (items) => {
      if (!items || items.length === 0) return;
      queueRef.current = items;
      queueIndexRef.current = 0;
      playItemInternal(items[0], true);
    },
    [playItemInternal]
  );

  const togglePlayPause = useCallback(() => {
    if (!activeItem) return;

    if (audioRef.current) {
      if (isPlaying && !isPaused) {
        audioRef.current.pause();
        setIsPlaying(false);
        setIsPaused(true);
      } else {
        audioRef.current.play().catch(() => {});
        setIsPlaying(true);
        setIsPaused(false);
      }
      return;
    }

    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      if (isPlaying && !isPaused) {
        window.speechSynthesis.pause();
        setIsPlaying(false);
        setIsPaused(true);
      } else if (isPaused) {
        window.speechSynthesis.resume();
        setIsPlaying(true);
        setIsPaused(false);
      } else {
        playItemInternal(activeItem, queueRef.current.length > 1);
      }
    }
  }, [activeItem, isPlaying, isPaused, playItemInternal]);

  useEffect(() => {
    return () => {
      stopAll();
    };
  }, [stopAll]);

  return {
    activeId,
    activeItem,
    isPlaying,
    isPaused,
    playbackRate,
    setPlaybackRate,
    isLooping,
    setIsLooping,
    audioMode,
    playItem,
    playSequence,
    togglePlayPause,
    stopAll,
    playClickTone: sharedFeedback.playClickTone,
    playChimeTone: sharedFeedback.playChimeTone,
  };
}
