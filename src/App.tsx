import { useEffect, useMemo, useState } from 'react';
import { Menu, Moon, Sun, Volume2, VolumeX, X } from 'lucide-react';
import { CurriculumMap } from './components/CurriculumMap';
import { GlossaryView } from './components/GlossaryView';
import { LessonWorkspace } from './components/LessonWorkspace';
import { ProgressView } from './components/ProgressView';
import { SandboxPlayground } from './components/SandboxPlayground';
import { ALL_LESSONS, SANDBOX_TEMPLATES, getLessonById } from './data/curriculum';
import {
  loadSoundEnabledPreference,
  playSoundEffect,
  saveSoundEnabledPreference,
} from './engine/soundEffects';

type ActiveTab = 'trilha' | 'aula' | 'laboratorio' | 'glossario' | 'progresso';
type ThemeMode = 'light' | 'dark';

const STORAGE_COMPLETED_KEY = 'pypasso_completed_lessons_v1';
const STORAGE_CODE_KEY = 'pypasso_saved_code_v1';
const STORAGE_CURRENT_KEY = 'pypasso_current_lesson_v1';
const STORAGE_THEME_KEY = 'pypasso_theme_v1';

function loadInitialTheme(): ThemeMode {
  try {
    const saved = localStorage.getItem(STORAGE_THEME_KEY);
    if (saved === 'dark' || saved === 'light') return saved;
    if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
  } catch {
    // ignore
  }
  return 'light';
}

function loadCompletedFromStorage(): Set<string> {
  try {
    const raw = localStorage.getItem(STORAGE_COMPLETED_KEY);
    if (!raw) return new Set();
    const arr = JSON.parse(raw);
    return Array.isArray(arr) ? new Set(arr.filter((x): x is string => typeof x === 'string')) : new Set();
  } catch {
    return new Set();
  }
}

function loadSavedCodeFromStorage(): Record<string, string> {
  try {
    const raw = localStorage.getItem(STORAGE_CODE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function loadCurrentLessonId(): string {
  try {
    const raw = localStorage.getItem(STORAGE_CURRENT_KEY);
    if (raw && ALL_LESSONS.some((l) => l.id === raw)) return raw;
  } catch {
    // ignore
  }
  return ALL_LESSONS[0].id;
}

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('trilha');
  const [theme, setTheme] = useState<ThemeMode>(loadInitialTheme);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(() => loadSoundEnabledPreference());
  const [currentLessonId, setCurrentLessonId] = useState<string>(loadCurrentLessonId);
  const [completedIds, setCompletedIds] = useState<Set<string>>(loadCompletedFromStorage);
  const [savedCodeByLesson, setSavedCodeByLesson] =
    useState<Record<string, string>>(loadSavedCodeFromStorage);
  const [sandboxCode, setSandboxCode] = useState<string>(SANDBOX_TEMPLATES[0].code);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const currentLesson = useMemo(() => getLessonById(currentLessonId), [currentLessonId]);

  useEffect(() => {
    const isDark = theme === 'dark';
    document.documentElement.classList.toggle('dark', isDark);
    try {
      localStorage.setItem(STORAGE_THEME_KEY, theme);
    } catch {
      // ignore
    }
  }, [theme]);

  useEffect(() => {
    saveSoundEnabledPreference(soundEnabled);
  }, [soundEnabled]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const toggleSound = () => {
    setSoundEnabled((prev) => {
      const next = !prev;
      if (next) {
        playSoundEffect('challenge_success', { enabled: true });
      }
      return next;
    });
  };

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_COMPLETED_KEY, JSON.stringify(Array.from(completedIds)));
    } catch {
      // ignore storage quota issues
    }
  }, [completedIds]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_CODE_KEY, JSON.stringify(savedCodeByLesson));
    } catch {
      // ignore
    }
  }, [savedCodeByLesson]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_CURRENT_KEY, currentLessonId);
    } catch {
      // ignore
    }
  }, [currentLessonId]);

  const handleOpenLesson = (lessonId: string) => {
    setCurrentLessonId(lessonId);
    setActiveTab('aula');
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleLessonCodeChange = (lessonId: string, nextCode: string) => {
    setSavedCodeByLesson((prev) => ({
      ...prev,
      [lessonId]: nextCode,
    }));
  };

  const handleMarkCompleted = (lessonId: string) => {
    setCompletedIds((prev) => {
      if (prev.has(lessonId)) return prev;
      const next = new Set(prev);
      next.add(lessonId);
      return next;
    });
  };

  const handleTryInSandbox = (snippet: string) => {
    setSandboxCode(snippet);
    setActiveTab('laboratorio');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleResetProgress = () => {
    setCompletedIds(new Set());
    setSavedCodeByLesson({});
    setCurrentLessonId(ALL_LESSONS[0].id);
  };

  const navItems: Array<{ id: ActiveTab; label: string }> = [
    { id: 'trilha', label: 'Trilha' },
    { id: 'aula', label: 'Aulas' },
    { id: 'laboratorio', label: 'Laboratório' },
    { id: 'glossario', label: 'Glossário' },
    { id: 'progresso', label: 'Progresso' },
  ];

  const currentCode =
    savedCodeByLesson[currentLesson.id] ?? currentLesson.challenge.starterCode;

  return (
    <div className="flex min-h-screen flex-col bg-[#F8FAFC] text-[#0F172A] transition-colors duration-200 dark:bg-slate-950 dark:text-slate-100">
      {/* Clean 3-Zone Top Bar */}
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-sm dark:border-slate-800 dark:bg-slate-900/95">
        <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => {
              setActiveTab('trilha');
              setMobileMenuOpen(false);
            }}
            className="font-display text-xl font-bold tracking-tight text-slate-900 dark:text-white whitespace-nowrap shrink-0"
          >
            PyPasso
          </button>

          {/* Zone 2: 5 concise single-line text navigation links */}
          <nav
            aria-label="Navegação principal"
            className="hidden md:flex items-center gap-7 text-sm font-medium"
          >
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`py-1 transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'text-blue-700 underline decoration-2 underline-offset-8 dark:text-blue-400'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Sound Toggle + Theme Switch + Primary Action (+ mobile menu trigger on small screens) */}
          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={toggleSound}
              aria-pressed={soundEnabled}
              aria-label={soundEnabled ? 'Silenciar efeitos sonoros' : 'Ativar efeitos sonoros'}
              title={soundEnabled ? 'Silenciar efeitos sonoros' : 'Ativar efeitos sonoros'}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 dark:hover:text-white shrink-0"
            >
              {soundEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Ativar modo claro' : 'Ativar modo escuro'}
              title={theme === 'dark' ? 'Ativar modo claro' : 'Ativar modo escuro'}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 dark:hover:text-white shrink-0"
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>

            <button
              type="button"
              onClick={() => handleOpenLesson(currentLesson.id)}
              className="rounded-lg bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 whitespace-nowrap shrink-0"
            >
              Continuar Aula {String(currentLesson.number).padStart(2, '0')}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
              className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 md:hidden"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile navigation drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Menu móvel"
            className="border-t border-slate-200 bg-white px-4 py-3 dark:border-slate-800 dark:bg-slate-900 md:hidden"
          >
            <div className="flex flex-col gap-1">
              {navItems.map((item) => {
                const isActive = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setActiveTab(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`rounded-lg px-3 py-2.5 text-left text-sm font-medium ${
                      isActive
                        ? 'bg-blue-50 text-blue-700 dark:bg-blue-950/60 dark:text-blue-300'
                        : 'text-slate-700 hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-slate-800'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </nav>
        )}
      </header>

      {/* Main Route Content */}
      <div className="flex flex-1 flex-col">
        {activeTab === 'trilha' && (
          <CurriculumMap
            completedIds={completedIds}
            currentLessonId={currentLessonId}
            onStartLesson={handleOpenLesson}
            onOpenSandbox={() => setActiveTab('laboratorio')}
            isDark={theme === 'dark'}
          />
        )}

        {activeTab === 'aula' && (
          <LessonWorkspace
            lesson={currentLesson}
            code={currentCode}
            onCodeChange={handleLessonCodeChange}
            completedIds={completedIds}
            soundEnabled={soundEnabled}
            onMarkCompleted={handleMarkCompleted}
            onSelectLesson={handleOpenLesson}
            onBackToMap={() => setActiveTab('trilha')}
          />
        )}

        {activeTab === 'laboratorio' && (
          <SandboxPlayground code={sandboxCode} onCodeChange={setSandboxCode} />
        )}

        {activeTab === 'glossario' && (
          <GlossaryView onTryInSandbox={handleTryInSandbox} />
        )}

        {activeTab === 'progresso' && (
          <ProgressView
            completedIds={completedIds}
            onOpenLesson={handleOpenLesson}
            onResetProgress={handleResetProgress}
          />
        )}
      </div>

      {/* Quiet Editorial Footer */}
      <footer className="mt-12 border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-4 py-6 text-xs text-slate-500 dark:text-slate-400 sm:px-6 lg:px-8">
          <span>PyPasso · Ensino interativo de Python em português</span>
          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => setActiveTab('trilha')}
              className="hover:text-slate-900 dark:hover:text-white"
            >
              Trilha
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('laboratorio')}
              className="hover:text-slate-900 dark:hover:text-white"
            >
              Laboratório
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('glossario')}
              className="hover:text-slate-900 dark:hover:text-white"
            >
              Glossário
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
