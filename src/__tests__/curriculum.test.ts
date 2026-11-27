import { describe, expect, it } from 'vitest';
import {
  ALL_LESSONS,
  GLOSSARY_TERMS,
  LEVELS,
  SANDBOX_TEMPLATES,
  getLessonById,
  getLevelById,
} from '../data/curriculum';
import { LESSON_DEEP_DIVES, getLessonDeepDive } from '../data/lessonDeepDives';

describe('curriculum & lessonDeepDives', () => {
  it('defines 5 ordered skill levels and 18 sequential lessons with unique IDs', () => {
    expect(LEVELS).toHaveLength(5);
    expect(ALL_LESSONS).toHaveLength(18);

    const levelIds = new Set(LEVELS.map((lv) => lv.id));
    const lessonIds = new Set<string>();

    ALL_LESSONS.forEach((lesson, index) => {
      expect(lesson.number).toBe(index + 1);
      expect(levelIds.has(lesson.levelId)).toBe(true);
      expect(lessonIds.has(lesson.id)).toBe(false);
      lessonIds.add(lesson.id);
      expect(lesson.challenge.hints).toHaveLength(2);
      expect(lesson.challenge.pythonTestScript.trim().length).toBeGreaterThan(20);
    });
  });

  it('resolves lessons and levels by ID with safe defaults', () => {
    expect(getLessonById('aula-10-dicionarios').number).toBe(10);
    expect(getLessonById('inexistente').id).toBe(ALL_LESSONS[0].id);

    expect(getLevelById('especialista').order).toBe(5);
    expect(getLevelById('inexistente' as never).id).toBe(LEVELS[0].id);
  });

  it('passes every liveCheck rule against each lesson solutionCode', () => {
    for (const lesson of ALL_LESSONS) {
      for (const rule of lesson.challenge.liveChecks) {
        expect(
          rule.check(lesson.challenge.solutionCode),
          `Expected liveCheck "${rule.id}" to pass for solution of ${lesson.id}`
        ).toBe(true);
      }
    }
  });

  it('provides complete deep-dive explanations with 3 extra examples for every lesson', () => {
    for (const lesson of ALL_LESSONS) {
      const deepDive = LESSON_DEEP_DIVES[lesson.id];
      expect(deepDive, `Missing deep dive for ${lesson.id}`).toBeDefined();
      expect(deepDive.whyItMatters.length).toBeGreaterThan(30);
      expect(deepDive.mentalModel.length).toBeGreaterThan(30);
      expect(deepDive.extraExamples).toHaveLength(3);
      expect(deepDive.commonMistakes.length).toBeGreaterThanOrEqual(2);
      expect(deepDive.suggestedQuestions).toHaveLength(3);
    }

    const fallback = getLessonDeepDive('unknown-lesson-id');
    expect(fallback.suggestedQuestions).toHaveLength(3);
  });

  it('includes populated glossary terms and runnable sandbox templates', () => {
    expect(GLOSSARY_TERMS.length).toBeGreaterThanOrEqual(15);
    expect(SANDBOX_TEMPLATES.length).toBeGreaterThanOrEqual(4);
  });
});
