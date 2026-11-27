import type {
  AudioContextLike,
  NoteStep,
  SoundCompletionContext,
  SoundEffectId,
  SoundSequence,
} from '../types/sound';

export const SOUND_PREFERENCE_STORAGE_KEY = 'pypasso_sound_enabled_v1';

const NOTE_ATTACK_SECONDS = 0.015;
const MINIMUM_EXPONENTIAL_GAIN = 0.0001;
const STOP_TAIL_PADDING_SECONDS = 0.02;

// Musical frequencies in Hz (C major scale, 5th–6th octave)
const NOTE_C5_HZ = 523.25;
const NOTE_E5_HZ = 659.25;
const NOTE_G5_HZ = 783.99;
const NOTE_B5_HZ = 987.77;
const NOTE_C6_HZ = 1046.5;
const NOTE_E6_HZ = 1318.51;

const SOUND_SEQUENCES: Record<SoundEffectId, SoundSequence> = {
  // Crisp two-note positive chime when passing an already-completed challenge
  challenge_success: {
    id: 'challenge_success',
    notes: [
      {
        frequencyHz: NOTE_C5_HZ,
        startOffsetSeconds: 0,
        durationSeconds: 0.14,
        waveform: 'triangle',
        peakGain: 0.14,
      },
      {
        frequencyHz: NOTE_G5_HZ,
        startOffsetSeconds: 0.09,
        durationSeconds: 0.24,
        waveform: 'sine',
        peakGain: 0.16,
      },
    ],
  },

  // Bright four-note major arpeggio celebrating a newly completed lesson
  lesson_complete: {
    id: 'lesson_complete',
    notes: [
      {
        frequencyHz: NOTE_C5_HZ,
        startOffsetSeconds: 0,
        durationSeconds: 0.14,
        waveform: 'triangle',
        peakGain: 0.14,
      },
      {
        frequencyHz: NOTE_E5_HZ,
        startOffsetSeconds: 0.09,
        durationSeconds: 0.14,
        waveform: 'triangle',
        peakGain: 0.15,
      },
      {
        frequencyHz: NOTE_G5_HZ,
        startOffsetSeconds: 0.18,
        durationSeconds: 0.16,
        waveform: 'triangle',
        peakGain: 0.16,
      },
      {
        frequencyHz: NOTE_C6_HZ,
        startOffsetSeconds: 0.27,
        durationSeconds: 0.38,
        waveform: 'sine',
        peakGain: 0.18,
      },
    ],
  },

  // Grand harmonic fanfare celebrating completion of the full learning path
  milestone_complete: {
    id: 'milestone_complete',
    notes: [
      {
        frequencyHz: NOTE_C5_HZ,
        startOffsetSeconds: 0,
        durationSeconds: 0.14,
        waveform: 'triangle',
        peakGain: 0.14,
      },
      {
        frequencyHz: NOTE_E5_HZ,
        startOffsetSeconds: 0.09,
        durationSeconds: 0.14,
        waveform: 'triangle',
        peakGain: 0.15,
      },
      {
        frequencyHz: NOTE_G5_HZ,
        startOffsetSeconds: 0.18,
        durationSeconds: 0.15,
        waveform: 'triangle',
        peakGain: 0.16,
      },
      {
        frequencyHz: NOTE_B5_HZ,
        startOffsetSeconds: 0.27,
        durationSeconds: 0.16,
        waveform: 'triangle',
        peakGain: 0.15,
      },
      {
        frequencyHz: NOTE_C6_HZ,
        startOffsetSeconds: 0.36,
        durationSeconds: 0.52,
        waveform: 'sine',
        peakGain: 0.18,
      },
      {
        frequencyHz: NOTE_E6_HZ,
        startOffsetSeconds: 0.36,
        durationSeconds: 0.52,
        waveform: 'sine',
        peakGain: 0.11,
      },
    ],
  },
};

type StorageReader = Pick<Storage, 'getItem'>;
type StorageWriter = Pick<Storage, 'setItem'>;

type AudioContextConstructor = new () => AudioContextLike;

let cachedAudioContext: AudioContextLike | null = null;

export function selectCompletionSound(context: SoundCompletionContext): SoundEffectId {
  if (context.wasAlreadyCompleted) {
    return 'challenge_success';
  }

  if (
    context.totalLessonsCount > 0 &&
    context.completedCountAfter >= context.totalLessonsCount
  ) {
    return 'milestone_complete';
  }

  return 'lesson_complete';
}

export function getSoundSequence(effectId: SoundEffectId): SoundSequence {
  return SOUND_SEQUENCES[effectId];
}

export function loadSoundEnabledPreference(storage?: StorageReader | null): boolean {
  const targetStorage = storage === undefined ? getDefaultBrowserStorage() : storage;
  if (!targetStorage) return true;

  try {
    const saved = targetStorage.getItem(SOUND_PREFERENCE_STORAGE_KEY);
    if (saved === 'false') return false;
    return true;
  } catch {
    return true;
  }
}

export function saveSoundEnabledPreference(
  enabled: boolean,
  storage?: StorageWriter | null
): void {
  const targetStorage = storage === undefined ? getDefaultBrowserStorage() : storage;
  if (!targetStorage) return;

  try {
    targetStorage.setItem(SOUND_PREFERENCE_STORAGE_KEY, enabled ? 'true' : 'false');
  } catch {
    // Ignore storage quota or private-browsing errors
  }
}

export function scheduleNote(
  audioContext: AudioContextLike,
  note: NoteStep,
  baseTimeSeconds: number
): void {
  const startTime = baseTimeSeconds + note.startOffsetSeconds;
  const attackEndTime = startTime + Math.min(NOTE_ATTACK_SECONDS, note.durationSeconds * 0.4);
  const releaseEndTime = startTime + note.durationSeconds;

  const oscillator = audioContext.createOscillator();
  const gainNode = audioContext.createGain();

  oscillator.type = note.waveform;
  oscillator.frequency.setValueAtTime(note.frequencyHz, startTime);

  // Use a smooth attack and exponential release envelope to avoid audible clicks
  gainNode.gain.setValueAtTime(MINIMUM_EXPONENTIAL_GAIN, startTime);
  gainNode.gain.linearRampToValueAtTime(note.peakGain, attackEndTime);
  gainNode.gain.exponentialRampToValueAtTime(MINIMUM_EXPONENTIAL_GAIN, releaseEndTime);

  oscillator.connect(gainNode);
  gainNode.connect(audioContext.destination);

  oscillator.start(startTime);
  oscillator.stop(releaseEndTime + STOP_TAIL_PADDING_SECONDS);
}

export interface PlaySoundOptions {
  enabled?: boolean;
  audioContext?: AudioContextLike | null;
}

export function playSoundEffect(
  effectId: SoundEffectId,
  options: PlaySoundOptions = {}
): boolean {
  if (options.enabled === false) {
    return false;
  }

  const audioContext =
    options.audioContext !== undefined ? options.audioContext : resolveBrowserAudioContext();
  if (!audioContext) {
    return false;
  }

  try {
    if (audioContext.state === 'suspended') {
      void Promise.resolve(audioContext.resume()).catch(() => {
        // Ignore autoplay resume rejections outside user gestures
      });
    }

    const sequence = getSoundSequence(effectId);
    const baseTimeSeconds = audioContext.currentTime;

    for (const note of sequence.notes) {
      scheduleNote(audioContext, note, baseTimeSeconds);
    }

    return true;
  } catch {
    return false;
  }
}

export function resetAudioContextForTests(): void {
  cachedAudioContext = null;
}

function getDefaultBrowserStorage(): Storage | null {
  if (typeof localStorage === 'undefined') return null;
  return localStorage;
}

function resolveBrowserAudioContext(): AudioContextLike | null {
  if (cachedAudioContext) {
    return cachedAudioContext;
  }

  const AudioCtor = getBrowserAudioContextConstructor();
  if (!AudioCtor) {
    return null;
  }

  try {
    cachedAudioContext = new AudioCtor();
    return cachedAudioContext;
  } catch {
    return null;
  }
}

function getBrowserAudioContextConstructor(): AudioContextConstructor | null {
  if (typeof window === 'undefined') return null;

  const browserWindow = window as unknown as {
    AudioContext?: AudioContextConstructor;
    webkitAudioContext?: AudioContextConstructor;
  };

  return browserWindow.AudioContext ?? browserWindow.webkitAudioContext ?? null;
}
