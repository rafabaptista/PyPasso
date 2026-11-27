import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  SOUND_PREFERENCE_STORAGE_KEY,
  getSoundSequence,
  loadSoundEnabledPreference,
  playSoundEffect,
  resetAudioContextForTests,
  saveSoundEnabledPreference,
  scheduleNote,
  selectCompletionSound,
} from '../engine/soundEffects';
import type {
  AudioContextLike,
  AudioGainLike,
  AudioOscillatorLike,
  NoteStep,
} from '../types/sound';

interface MockAudioHandles {
  context: AudioContextLike;
  oscillators: AudioOscillatorLike[];
  gains: AudioGainLike[];
  resumeMock: ReturnType<typeof vi.fn>;
}

function createMockAudioContext(state: string = 'running', currentTime = 1.5): MockAudioHandles {
  const oscillators: AudioOscillatorLike[] = [];
  const gains: AudioGainLike[] = [];
  const destination = { id: 'mock-destination' };
  const resumeMock = vi.fn().mockResolvedValue(undefined);

  const context: AudioContextLike = {
    currentTime,
    state,
    destination,
    resume: resumeMock,
    createOscillator: vi.fn(() => {
      const osc: AudioOscillatorLike = {
        type: 'sine',
        frequency: {
          setValueAtTime: vi.fn(),
        },
        connect: vi.fn(),
        start: vi.fn(),
        stop: vi.fn(),
      };
      oscillators.push(osc);
      return osc;
    }),
    createGain: vi.fn(() => {
      const gain: AudioGainLike = {
        gain: {
          setValueAtTime: vi.fn(),
          linearRampToValueAtTime: vi.fn(),
          exponentialRampToValueAtTime: vi.fn(),
        },
        connect: vi.fn(),
      };
      gains.push(gain);
      return gain;
    }),
  };

  return { context, oscillators, gains, resumeMock };
}

describe('soundEffects engine', () => {
  beforeEach(() => {
    resetAudioContextForTests();
  });

  afterEach(() => {
    resetAudioContextForTests();
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  describe('selectCompletionSound', () => {
    it('returns lesson_complete when finishing a lesson for the first time', () => {
      expect(
        selectCompletionSound({
          wasAlreadyCompleted: false,
          completedCountAfter: 1,
          totalLessonsCount: 18,
        })
      ).toBe('lesson_complete');
    });

    it('returns challenge_success when re-solving an already completed lesson', () => {
      expect(
        selectCompletionSound({
          wasAlreadyCompleted: true,
          completedCountAfter: 5,
          totalLessonsCount: 18,
        })
      ).toBe('challenge_success');
    });

    it('returns milestone_complete when completing the final lesson of the curriculum', () => {
      expect(
        selectCompletionSound({
          wasAlreadyCompleted: false,
          completedCountAfter: 18,
          totalLessonsCount: 18,
        })
      ).toBe('milestone_complete');
    });

    it('returns challenge_success when re-running the final lesson if already completed', () => {
      expect(
        selectCompletionSound({
          wasAlreadyCompleted: true,
          completedCountAfter: 18,
          totalLessonsCount: 18,
        })
      ).toBe('challenge_success');
    });
  });

  describe('getSoundSequence', () => {
    it('provides valid non-empty note sequences with safe volume levels', () => {
      const effects = ['challenge_success', 'lesson_complete', 'milestone_complete'] as const;

      for (const effectId of effects) {
        const sequence = getSoundSequence(effectId);
        expect(sequence.id).toBe(effectId);
        expect(sequence.notes.length).toBeGreaterThanOrEqual(2);

        for (const note of sequence.notes) {
          expect(note.frequencyHz).toBeGreaterThan(200);
          expect(note.durationSeconds).toBeGreaterThan(0);
          expect(note.startOffsetSeconds).toBeGreaterThanOrEqual(0);
          expect(note.peakGain).toBeGreaterThan(0);
          expect(note.peakGain).toBeLessThanOrEqual(0.3);
        }
      }
    });

    it('gives lesson_complete more notes than challenge_success and milestone_complete the richest chord', () => {
      const challengeCount = getSoundSequence('challenge_success').notes.length;
      const lessonCount = getSoundSequence('lesson_complete').notes.length;
      const milestoneCount = getSoundSequence('milestone_complete').notes.length;

      expect(lessonCount).toBeGreaterThan(challengeCount);
      expect(milestoneCount).toBeGreaterThan(lessonCount);
    });
  });

  describe('preference persistence', () => {
    it('defaults to enabled when storage is empty or unavailable', () => {
      const emptyStorage = { getItem: vi.fn(() => null) };
      expect(loadSoundEnabledPreference(emptyStorage)).toBe(true);
      expect(loadSoundEnabledPreference(null)).toBe(true);
    });

    it('reads saved false and true values from storage', () => {
      const disabledStorage = { getItem: vi.fn(() => 'false') };
      const enabledStorage = { getItem: vi.fn(() => 'true') };

      expect(loadSoundEnabledPreference(disabledStorage)).toBe(false);
      expect(disabledStorage.getItem).toHaveBeenCalledWith(SOUND_PREFERENCE_STORAGE_KEY);
      expect(loadSoundEnabledPreference(enabledStorage)).toBe(true);
    });

    it('falls back to true when storage throws an error', () => {
      const throwingStorage = {
        getItem: vi.fn(() => {
          throw new Error('Storage blocked');
        }),
      };

      expect(loadSoundEnabledPreference(throwingStorage)).toBe(true);
    });

    it('saves enabled state and ignores storage write errors', () => {
      const mockStorage = { setItem: vi.fn() };
      saveSoundEnabledPreference(false, mockStorage);
      expect(mockStorage.setItem).toHaveBeenCalledWith(SOUND_PREFERENCE_STORAGE_KEY, 'false');

      saveSoundEnabledPreference(true, mockStorage);
      expect(mockStorage.setItem).toHaveBeenCalledWith(SOUND_PREFERENCE_STORAGE_KEY, 'true');

      const failingStorage = {
        setItem: vi.fn(() => {
          throw new Error('Quota exceeded');
        }),
      };
      expect(() => saveSoundEnabledPreference(false, failingStorage)).not.toThrow();
    });
  });

  describe('scheduleNote', () => {
    it('configures oscillator, smooth gain envelope, and audio graph connections', () => {
      const { context, oscillators, gains } = createMockAudioContext('running', 2.0);
      const note: NoteStep = {
        frequencyHz: 523.25,
        startOffsetSeconds: 0.1,
        durationSeconds: 0.2,
        waveform: 'triangle',
        peakGain: 0.15,
      };

      scheduleNote(context, note, 2.0);

      expect(oscillators).toHaveLength(1);
      expect(gains).toHaveLength(1);

      const osc = oscillators[0];
      const gain = gains[0];

      expect(osc.type).toBe('triangle');
      expect(osc.frequency.setValueAtTime).toHaveBeenCalledWith(523.25, 2.1);
      expect(osc.connect).toHaveBeenCalledWith(gain);
      expect(gain.connect).toHaveBeenCalledWith(context.destination);

      expect(gain.gain.setValueAtTime).toHaveBeenCalledWith(0.0001, expect.closeTo(2.1, 5));
      expect(gain.gain.linearRampToValueAtTime).toHaveBeenCalledWith(0.15, expect.closeTo(2.115, 5));
      expect(gain.gain.exponentialRampToValueAtTime).toHaveBeenCalledWith(
        0.0001,
        expect.closeTo(2.3, 5)
      );

      expect(osc.start).toHaveBeenCalledWith(2.1);
      expect(osc.stop).toHaveBeenCalledWith(expect.closeTo(2.32, 5));
    });
  });

  describe('playSoundEffect', () => {
    it('does nothing and returns false when sound is disabled', () => {
      const { context, oscillators } = createMockAudioContext();
      const played = playSoundEffect('lesson_complete', {
        enabled: false,
        audioContext: context,
      });

      expect(played).toBe(false);
      expect(oscillators).toHaveLength(0);
    });

    it('schedules all notes for the requested sequence and returns true', () => {
      const { context, oscillators } = createMockAudioContext('running', 0.5);
      const played = playSoundEffect('lesson_complete', {
        enabled: true,
        audioContext: context,
      });

      expect(played).toBe(true);
      expect(oscillators).toHaveLength(getSoundSequence('lesson_complete').notes.length);
    });

    it('resumes a suspended AudioContext before scheduling notes', () => {
      const { context, resumeMock, oscillators } = createMockAudioContext('suspended', 0);
      const played = playSoundEffect('challenge_success', {
        enabled: true,
        audioContext: context,
      });

      expect(played).toBe(true);
      expect(resumeMock).toHaveBeenCalledTimes(1);
      expect(oscillators).toHaveLength(getSoundSequence('challenge_success').notes.length);
    });

    it('resolves window.AudioContext and reuses the cached singleton instance', () => {
      const { context, oscillators } = createMockAudioContext('running', 0);
      const AudioContextSpy = vi.fn(function () {
        return context;
      });
      vi.stubGlobal('window', { AudioContext: AudioContextSpy });

      expect(playSoundEffect('challenge_success')).toBe(true);
      expect(playSoundEffect('milestone_complete')).toBe(true);

      expect(AudioContextSpy).toHaveBeenCalledTimes(1);
      expect(oscillators).toHaveLength(
        getSoundSequence('challenge_success').notes.length +
          getSoundSequence('milestone_complete').notes.length
      );
    });

    it('falls back to webkitAudioContext when standard AudioContext is absent', () => {
      const { context, oscillators } = createMockAudioContext('running', 0);
      const WebkitAudioSpy = vi.fn(function () {
        return context;
      });
      vi.stubGlobal('window', { webkitAudioContext: WebkitAudioSpy });

      expect(playSoundEffect('challenge_success')).toBe(true);
      expect(WebkitAudioSpy).toHaveBeenCalledTimes(1);
      expect(oscillators).toHaveLength(getSoundSequence('challenge_success').notes.length);
    });

    it('returns false gracefully when Web Audio API is unavailable or throws', () => {
      vi.stubGlobal('window', {});
      expect(playSoundEffect('lesson_complete')).toBe(false);

      const brokenContext: AudioContextLike = {
        currentTime: 0,
        state: 'running',
        destination: {},
        resume: vi.fn(),
        createOscillator: vi.fn(() => {
          throw new Error('Audio hardware failed');
        }),
        createGain: vi.fn(),
      };

      expect(playSoundEffect('lesson_complete', { audioContext: brokenContext })).toBe(false);
    });
  });
});
