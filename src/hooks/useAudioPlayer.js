import { useState, useRef, useCallback, useEffect } from 'react';

/**
 * Generates subtle Web Audio API feedback tones (used for Tasbeeh tactile clicks
 * and gentle completion chimes).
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
    const notes = [523.25, 659.25, 783.99];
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
 * Normalizes Urdu/Quranic script characters into standard Arabic script
 * so browser Arabic TTS voices pronounce Harakat and words accurately.
 */
function normalizeArabicForSpeech(text = '') {
  return text
    .replace(/۞/g, '، ')
    .replace(/لِلّٰهِ/g, 'لِلَّهِ')
    .replace(/اللّٰهُ/g, 'اللَّهُ')
    .replace(/اللّٰهِ/g, 'اللَّهِ')
    .replace(/اللّٰهَ/g, 'اللَّهَ')
    .replace(/\u0670/g, 'ا') // superscript alef
    .replace(/ی/g, 'ي')
    .replace(/ے/g, 'ي')
    .replace(/ک/g, 'ك')
    .replace(/ہ|ھ/g, 'ه')
    .replace(/ۃ/g, 'ة')
    .replace(/ٓ/g, '')
    .trim();
}

/**
 * Unified Audio Player hook for Noorani Qaida, Makharij, Namaz & Masnoon Duas.
 *
 * Reliability design:
 * 1. Loads `public/assets/audio/manifest.json` on mount so local missing MP3s do NOT
 *    trigger async 404/HTML-rewrite delays that break browser speechSynthesis gestures.
 * 2. Plays real MP3 URLs directly (e.g. Qari Surah MP3s or uploaded custom MP3s).
 * 3. Otherwise runs Web Speech API synchronously inside the user's click gesture:
 *    - Uses an Arabic (`ar-*`) voice if installed in the OS/browser.
 *    - Automatically falls back to clear phonetic pronunciation (`transliteration` /
 *      `speechFallback` / `nameEn`) when no Arabic voice pack is installed, so
 *      students ALWAYS hear the word or Dua read aloud.
 * 4. Optional `readMeaning` mode reads the English translation after the Arabic/Dua.
 */
export function useAudioPlayer() {
  const [activeId, setActiveId] = useState(null);
  const [activeItem, setActiveItem] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [isLooping, setIsLooping] = useState(false);
  const [readMeaning, setReadMeaning] = useState(false);
  const [audioMode, setAudioMode] = useState('idle'); // 'custom' | 'arabic-tts' | 'phonetic-tts' | 'tone' | 'idle'
  const [hasArabicVoice, setHasArabicVoice] = useState(false);

  const audioRef = useRef(null);
  const utteranceRef = useRef(null); // Prevents Chrome GC from dropping onend
  const keepAliveRef = useRef(null);
  const availableLocalFilesRef = useRef(new Set());
  const voicesRef = useRef([]);
  const queueRef = useRef([]);
  const queueIndexRef = useRef(0);
  const timerRef = useRef(null);
  const isLoopingRef = useRef(isLooping);
  const playbackRateRef = useRef(playbackRate);
  const readMeaningRef = useRef(readMeaning);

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

  useEffect(() => {
    readMeaningRef.current = readMeaning;
  }, [readMeaning]);

  // Discover available voices & local custom MP3 manifest
  useEffect(() => {
    if (typeof window === 'undefined') return;

    fetch('/assets/audio/manifest.json')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && Array.isArray(data.files)) {
          availableLocalFilesRef.current = new Set(data.files);
        }
      })
      .catch(() => {});

    if ('speechSynthesis' in window) {
      const updateVoices = () => {
        const list = window.speechSynthesis.getVoices() || [];
        voicesRef.current = list;
        setHasArabicVoice(list.some((v) => v.lang.toLowerCase().startsWith('ar')));
      };
      updateVoices();
      window.speechSynthesis.addEventListener('voiceschanged', updateVoices);
      return () => {
        window.speechSynthesis.removeEventListener('voiceschanged', updateVoices);
      };
    }
  }, []);

  const clearTimers = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    if (keepAliveRef.current) {
      clearInterval(keepAliveRef.current);
      keepAliveRef.current = null;
    }
  };

  const stopAll = useCallback(() => {
    clearTimers();
    if (audioRef.current) {
      audioRef.current.onended = null;
      audioRef.current.onerror = null;
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      audioRef.current = null;
    }
    utteranceRef.current = null;
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
        window.speechSynthesis.cancel();
      }
    }
    queueRef.current = [];
    queueIndexRef.current = 0;
    setIsPlaying(false);
    setIsPaused(false);
    setActiveId(null);
    setActiveItem(null);
    setAudioMode('idle');
  }, []);

  const handleTrackComplete = useCallback((playItemInternal) => {
    clearTimers();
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
  }, []);

  const speakText = useCallback((text, lang, rate, onDone) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window) || !text) {
      onDone();
      return;
    }

    const voices = voicesRef.current.length > 0 ? voicesRef.current : window.speechSynthesis.getVoices();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang;
    utterance.rate = rate;
    utterance.pitch = 1.0;

    const langPrefix = lang.split('-')[0].toLowerCase();
    const matchedVoice =
      voices.find((v) => v.lang.toLowerCase() === lang.toLowerCase()) ||
      voices.find((v) => v.lang.toLowerCase().startsWith(langPrefix));

    if (matchedVoice) {
      utterance.voice = matchedVoice;
    }

    utteranceRef.current = utterance;

    // Chrome pauses speechSynthesis utterances longer than ~15s without periodic resume()
    keepAliveRef.current = setInterval(() => {
      if (window.speechSynthesis.speaking && !window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
      }
    }, 8000);

    utterance.onend = () => {
      clearTimers();
      utteranceRef.current = null;
      onDone();
    };
    utterance.onerror = () => {
      clearTimers();
      utteranceRef.current = null;
      onDone();
    };

    window.speechSynthesis.speak(utterance);
  }, []);

  const playWithSpeechFallback = useCallback(
    (item, playItemInternal) => {
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
        setAudioMode('tone');
        sharedFeedback.playChimeTone();
        timerRef.current = setTimeout(() => {
          handleTrackComplete(playItemInternal);
        }, playbackRateRef.current === 0.75 ? 1400 : 1000);
        return;
      }

      const voices = voicesRef.current.length > 0 ? voicesRef.current : window.speechSynthesis.getVoices();
      const arabicVoice = voices.find((v) => v.lang.toLowerCase().startsWith('ar'));

      const rawArabic = item.speechText || item.arabic || '';
      const cleanArabic = normalizeArabicForSpeech(rawArabic);
      const phoneticText =
        item.speechFallback || item.transliteration || item.nameEn || item.label || '';

      const rate = playbackRateRef.current === 0.75 ? 0.72 : 0.9;

      const finishItem = () => {
        if (readMeaningRef.current && item.english) {
          speakText(item.english, 'en-US', rate, () => {
            timerRef.current = setTimeout(() => handleTrackComplete(playItemInternal), 240);
          });
        } else {
          timerRef.current = setTimeout(() => handleTrackComplete(playItemInternal), 220);
        }
      };

      if (arabicVoice && cleanArabic) {
        setAudioMode('arabic-tts');
        speakText(cleanArabic, arabicVoice.lang || 'ar-SA', rate, finishItem);
      } else if (phoneticText) {
        setAudioMode('phonetic-tts');
        speakText(phoneticText, 'en-US', rate, finishItem);
      } else if (cleanArabic) {
        setAudioMode('arabic-tts');
        speakText(cleanArabic, 'ar-SA', rate, finishItem);
      } else {
        setAudioMode('tone');
        sharedFeedback.playChimeTone();
        timerRef.current = setTimeout(() => handleTrackComplete(playItemInternal), 1000);
      }
    },
    [handleTrackComplete, speakText]
  );

  const shouldUseAudioUrl = (url) => {
    if (!url) return false;
    if (url.startsWith('http://') || url.startsWith('https://')) return true;
    return availableLocalFilesRef.current.has(url);
  };

  const playItemInternal = useCallback(
    (item, fromQueue = false) => {
      if (!item) return;

      clearTimers();
      if (audioRef.current) {
        audioRef.current.onended = null;
        audioRef.current.onerror = null;
        audioRef.current.pause();
        audioRef.current = null;
      }
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
          window.speechSynthesis.cancel();
        }
      }

      if (!fromQueue) {
        queueRef.current = [item];
        queueIndexRef.current = 0;
      }

      setActiveId(item.id);
      setActiveItem(item);
      setIsPlaying(true);
      setIsPaused(false);

      if (shouldUseAudioUrl(item.audioUrl)) {
        const audio = new Audio(item.audioUrl);
        audio.playbackRate = playbackRateRef.current;
        audioRef.current = audio;
        setAudioMode('custom');

        audio.onended = () => {
          if (readMeaningRef.current && item.english) {
            const rate = playbackRateRef.current === 0.75 ? 0.72 : 0.9;
            speakText(item.english, 'en-US', rate, () => handleTrackComplete(playItemInternal));
          } else {
            handleTrackComplete(playItemInternal);
          }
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
        // Synchronous call inside click gesture so Web Speech is never blocked
        playWithSpeechFallback(item, playItemInternal);
      }
    },
    [handleTrackComplete, playWithSpeechFallback, speakText]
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
    readMeaning,
    setReadMeaning,
    audioMode,
    hasArabicVoice,
    playItem,
    playSequence,
    togglePlayPause,
    stopAll,
    playClickTone: sharedFeedback.playClickTone,
    playChimeTone: sharedFeedback.playChimeTone,
  };
}
