export type SoundEffectId = 'challenge_success' | 'lesson_complete' | 'milestone_complete';

export type OscillatorWaveform = 'sine' | 'triangle';

export interface NoteStep {
  frequencyHz: number;
  startOffsetSeconds: number;
  durationSeconds: number;
  waveform: OscillatorWaveform;
  peakGain: number;
}

export interface SoundSequence {
  id: SoundEffectId;
  notes: readonly NoteStep[];
}

export interface SoundCompletionContext {
  wasAlreadyCompleted: boolean;
  completedCountAfter: number;
  totalLessonsCount: number;
}

export interface AudioParamLike {
  setValueAtTime(value: number, startTime: number): void;
  linearRampToValueAtTime(value: number, endTime: number): void;
  exponentialRampToValueAtTime(value: number, endTime: number): void;
}

export interface AudioGainLike {
  gain: AudioParamLike;
  connect(destination: unknown): void;
}

export interface AudioOscillatorLike {
  type: OscillatorWaveform;
  frequency: Pick<AudioParamLike, 'setValueAtTime'>;
  connect(destination: AudioGainLike): void;
  start(when?: number): void;
  stop(when?: number): void;
}

export interface AudioContextLike {
  readonly currentTime: number;
  readonly state: string;
  readonly destination: unknown;
  createOscillator(): AudioOscillatorLike;
  createGain(): AudioGainLike;
  resume(): Promise<void> | void;
}
