import { useMemo, useState } from 'react';
import { ALL_LESSONS } from '../data/curriculum';

interface DynamicLearningPathProps {
  completedIds: Set<string>;
  currentLessonId: string;
  onSelectLesson: (lessonId: string) => void;
  isDark?: boolean;
}

interface StepNode {
  lessonIndex: number;
  gx: number;
  gy: number;
  height: number; // altura arquitetônica em unidades Z
}

/**
 * 18 blocos modulares em caminho isométrico contínuo (do canto inferior esquerdo
 * ao topo direito), correspondendo 1-a-1 às 18 aulas da trilha PyPasso.
 * Cada passo avança estritamente para a direita (gx - gy cresce +1 por passo),
 * garantindo 100% de visibilidade sem sobreposição indesejada.
 */
const STEP_NODES: StepNode[] = [
  // Módulo 1: Primeiros Passos (Aulas 01–04)
  { lessonIndex: 0, gx: 0, gy: 9, height: 1.05 },
  { lessonIndex: 1, gx: 0, gy: 8, height: 1.05 },
  { lessonIndex: 2, gx: 0, gy: 7, height: 1.15 },
  { lessonIndex: 3, gx: 0, gy: 6, height: 1.65 }, // marco Módulo 1

  // Módulo 2: Decisões e Repetição (Aulas 05–08)
  { lessonIndex: 4, gx: 1, gy: 6, height: 1.05 },
  { lessonIndex: 5, gx: 2, gy: 6, height: 1.05 },
  { lessonIndex: 6, gx: 2, gy: 5, height: 1.15 },
  { lessonIndex: 7, gx: 2, gy: 4, height: 1.75 }, // marco Módulo 2

  // Módulo 3: Dados e Funções (Aulas 09–12)
  { lessonIndex: 8, gx: 2, gy: 3, height: 1.1 },
  { lessonIndex: 9, gx: 3, gy: 3, height: 1.05 },
  { lessonIndex: 10, gx: 4, gy: 3, height: 1.15 },
  { lessonIndex: 11, gx: 4, gy: 2, height: 1.8 }, // marco Módulo 3

  // Módulo 4: Python Elegante e Objetos (Aulas 13–16)
  { lessonIndex: 12, gx: 4, gy: 1, height: 1.15 },
  { lessonIndex: 13, gx: 5, gy: 1, height: 1.1 },
  { lessonIndex: 14, gx: 6, gy: 1, height: 1.2 },
  { lessonIndex: 15, gx: 6, gy: 0, height: 1.9 }, // marco Módulo 4

  // Módulo 5: Arquitetura Especialista (Aulas 17–18)
  { lessonIndex: 16, gx: 6, gy: -1, height: 1.35 },
  { lessonIndex: 17, gx: 6, gy: -2, height: 2.15 }, // topo Especialista
];

const TILE_W = 27;
const TILE_H = 15;
const UNIT_Z = 20;
const ORIGIN_X = 283;
const ORIGIN_Y = 104;

function iso(gx: number, gy: number, gz = 0): [number, number] {
  const x = ORIGIN_X + (gx - gy) * TILE_W;
  const y = ORIGIN_Y + (gx + gy) * TILE_H - gz * UNIT_Z;
  return [x, y];
}

function pts(coords: Array<[number, number]>): string {
  return coords.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
}

interface BoxPolygons {
  shadow: string;
  top: string;
  left: string;
  right: string;
  topCenter: [number, number];
}

function buildIsoBox(
  cx: number,
  cy: number,
  halfX: number,
  halfY: number,
  zBottom: number,
  zTop: number
): BoxPolygons {
  const x0 = cx - halfX;
  const x1 = cx + halfX;
  const y0 = cy - halfY;
  const y1 = cy + halfY;

  // 4 cantos da base (z = zBottom)
  const bN = iso(x0, y0, zBottom);
  const bE = iso(x1, y0, zBottom);
  const bS = iso(x1, y1, zBottom);
  const bW = iso(x0, y1, zBottom);

  // 4 cantos do topo (z = zTop)
  const tN = iso(x0, y0, zTop);
  const tE = iso(x1, y0, zTop);
  const tS = iso(x1, y1, zTop);
  const tW = iso(x0, y1, zTop);

  // Sombra sutil deslocada na base
  const shN = iso(x0 + 0.14, y0 + 0.14, 0);
  const shE = iso(x1 + 0.14, y0 + 0.14, 0);
  const shS = iso(x1 + 0.14, y1 + 0.14, 0);
  const shW = iso(x0 + 0.14, y1 + 0.14, 0);

  return {
    shadow: pts([shN, shE, shS, shW]),
    top: pts([tN, tE, tS, tW]),
    left: pts([tW, tS, bS, bW]),
    right: pts([tS, tE, bE, bS]),
    topCenter: iso(cx, cy, zTop),
  };
}

type RenderItem =
  | {
      kind: 'connector';
      key: string;
      depth: number;
      box: BoxPolygons;
      bothDone: boolean;
    }
  | {
      kind: 'step';
      key: string;
      depth: number;
      node: StepNode;
      box: BoxPolygons;
      lessonId: string;
      lessonNumber: number;
      lessonTitle: string;
      isDone: boolean;
      isNext: boolean;
    };

export function DynamicLearningPath({
  completedIds,
  currentLessonId,
  onSelectLesson,
  isDark = false,
}: DynamicLearningPathProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const nextLessonId = useMemo(() => {
    if (currentLessonId && !completedIds.has(currentLessonId)) {
      return currentLessonId;
    }
    const firstPending = ALL_LESSONS.find((l) => !completedIds.has(l.id));
    return firstPending ? firstPending.id : null;
  }, [completedIds, currentLessonId]);

  const completedCount = completedIds.size;
  const totalCount = ALL_LESSONS.length;

  // Construção das linhas sutis da grade arquitetônica de fundo
  const gridLines = useMemo(() => {
    const lines: Array<{ x1: number; y1: number; x2: number; y2: number }> = [];
    for (let gx = -1; gx <= 8; gx += 2) {
      const [x1, y1] = iso(gx, -3, 0);
      const [x2, y2] = iso(gx, 11, 0);
      lines.push({ x1, y1, x2, y2 });
    }
    for (let gy = -3; gy <= 11; gy += 2) {
      const [x1, y1] = iso(-1, gy, 0);
      const [x2, y2] = iso(8, gy, 0);
      lines.push({ x1, y1, x2, y2 });
    }
    return lines;
  }, []);

  // Monta blocos e conectores em ordem de profundidade (painter's algorithm)
  const renderItems = useMemo<RenderItem[]>(() => {
    const items: RenderItem[] = [];

    for (let i = 0; i < STEP_NODES.length; i++) {
      const node = STEP_NODES[i];
      const lesson = ALL_LESSONS[node.lessonIndex];
      if (!lesson) continue;

      const isDone = completedIds.has(lesson.id);
      const isNext = lesson.id === nextLessonId && !isDone;
      const box = buildIsoBox(node.gx, node.gy, 0.42, 0.42, 0, node.height);

      items.push({
        kind: 'step',
        key: lesson.id,
        depth: node.gx + node.gy,
        node,
        box,
        lessonId: lesson.id,
        lessonNumber: lesson.number,
        lessonTitle: lesson.title,
        isDone,
        isNext,
      });

      // Conector entre passo i e passo i+1
      if (i < STEP_NODES.length - 1) {
        const nextNode = STEP_NODES[i + 1];
        const nextLesson = ALL_LESSONS[nextNode.lessonIndex];
        if (nextLesson) {
          const midX = (node.gx + nextNode.gx) / 2;
          const midY = (node.gy + nextNode.gy) / 2;
          const isXStep = nextNode.gx !== node.gx;
          const connBox = buildIsoBox(
            midX,
            midY,
            isXStep ? 0.14 : 0.18,
            isXStep ? 0.18 : 0.14,
            0.05,
            0.55
          );
          items.push({
            kind: 'connector',
            key: `conn-${i}`,
            depth: midX + midY,
            box: connBox,
            bothDone: isDone && completedIds.has(nextLesson.id),
          });
        }
      }
    }

    // Ordenação por profundidade: menor (gx + gy) atrás, maior à frente
    items.sort((a, b) => a.depth - b.depth);
    return items;
  }, [completedIds, nextLessonId]);

  const activeLesson = useMemo(() => {
    const targetId = hoveredId ?? nextLessonId ?? currentLessonId;
    return ALL_LESSONS.find((l) => l.id === targetId) ?? ALL_LESSONS[0];
  }, [hoveredId, nextLessonId, currentLessonId]);

  const activeIsDone = completedIds.has(activeLesson.id);

  return (
    <div className="flex h-full min-h-[280px] flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-[#FAFBF9] dark:border-slate-800 dark:bg-slate-900">
      {/* Palco isométrico interativo */}
      <div className="relative flex flex-1 items-center justify-center px-2 pt-2">
        <svg
          viewBox="0 0 540 285"
          role="img"
          aria-label={`Trilha visual de progresso: ${completedCount} de ${totalCount} aulas concluídas`}
          className="h-full w-full max-h-[250px] select-none"
        >
          {/* Linhas sutis de planta arquitetônica */}
          <g
            stroke={isDark ? '#334155' : '#E2E8F0'}
            strokeWidth="0.85"
            opacity={isDark ? '0.55' : '0.75'}
          >
            {gridLines.map((line, idx) => (
              <line
                key={idx}
                x1={line.x1}
                y1={line.y1}
                x2={line.x2}
                y2={line.y2}
              />
            ))}
          </g>

          {/* Pontinhos discretos nos cruzamentos (detalhe editorial) */}
          <g fill={isDark ? '#475569' : '#CBD5E1'}>
            {STEP_NODES.filter((_, i) => i % 3 === 0).map((n) => {
              const [px, py] = iso(n.gx + 0.9, n.gy + 0.9, 0);
              return <circle key={`dot-${n.lessonIndex}`} cx={px} cy={py} r="1.4" />;
            })}
          </g>

          {/* Camada de sombras suaves no plano base */}
          <g fill="#020617" opacity={isDark ? '0.35' : '0.06'}>
            {renderItems
              .filter((item) => item.kind === 'step')
              .map((item) => (
                <polygon key={`sh-${item.key}`} points={item.box.shadow} />
              ))}
          </g>

          {/* Blocos e conectores em ordem de profundidade */}
          {renderItems.map((item) => {
            if (item.kind === 'connector') {
              const topFill = item.bothDone
                ? '#34D399'
                : isDark
                  ? '#64748B'
                  : '#CBD5E1';
              const leftFill = item.bothDone
                ? '#10B981'
                : isDark
                  ? '#475569'
                  : '#94A3B8';
              const rightFill = item.bothDone
                ? '#059669'
                : isDark
                  ? '#334155'
                  : '#64748B';
              const strokeColor = item.bothDone
                ? '#065F46'
                : isDark
                  ? '#0F172A'
                  : '#475569';

              return (
                <g key={item.key} className="transition-colors duration-300">
                  <polygon
                    points={item.box.left}
                    fill={leftFill}
                    stroke={strokeColor}
                    strokeWidth="0.9"
                    strokeLinejoin="round"
                  />
                  <polygon
                    points={item.box.right}
                    fill={rightFill}
                    stroke={strokeColor}
                    strokeWidth="0.9"
                    strokeLinejoin="round"
                  />
                  <polygon
                    points={item.box.top}
                    fill={topFill}
                    stroke={strokeColor}
                    strokeWidth="0.9"
                    strokeLinejoin="round"
                  />
                </g>
              );
            }

            const isHovered = hoveredId === item.lessonId;

            // Verde quando concluída, amarelo na aula atual, cinza nas demais pendentes
            const palette = item.isDone
              ? {
                  top: isHovered ? '#6EE7B7' : '#34D399',
                  left: isHovered ? '#34D399' : '#10B981',
                  right: isHovered ? '#10B981' : '#059669',
                  stroke: '#064E3B',
                  text: '#022C22',
                }
              : item.isNext
                ? {
                    top: isHovered ? '#FEF08A' : '#FDE047',
                    left: isHovered ? '#FDE047' : '#FACC15',
                    right: isHovered ? '#EAB308' : '#CA8A04',
                    stroke: '#713F12',
                    text: '#422006',
                  }
                : isDark
                  ? {
                      top: isHovered ? '#94A3B8' : '#64748B',
                      left: isHovered ? '#64748B' : '#475569',
                      right: isHovered ? '#475569' : '#334155',
                      stroke: isHovered ? '#60A5FA' : '#0F172A',
                      text: '#F1F5F9',
                    }
                  : {
                      top: isHovered ? '#E2E8F0' : '#CBD5E1',
                      left: isHovered ? '#CBD5E1' : '#94A3B8',
                      right: isHovered ? '#94A3B8' : '#64748B',
                      stroke: isHovered ? '#1D4ED8' : '#334155',
                      text: '#334155',
                    };

            return (
              <g
                key={item.key}
                role="button"
                tabIndex={0}
                aria-label={`Aula ${String(item.lessonNumber).padStart(2, '0')}: ${item.lessonTitle} (${
                  item.isDone ? 'Concluída' : item.isNext ? 'Atual' : 'Pendente'
                })`}
                onClick={() => onSelectLesson(item.lessonId)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectLesson(item.lessonId);
                  }
                }}
                onMouseEnter={() => setHoveredId(item.lessonId)}
                onMouseLeave={() => setHoveredId(null)}
                onFocus={() => setHoveredId(item.lessonId)}
                onBlur={() => setHoveredId(null)}
                className="cursor-pointer outline-none"
                style={{
                  transform: isHovered ? 'translateY(-3px)' : 'translateY(0px)',
                  transition: 'transform 160ms cubic-bezier(0.16, 1, 0.3, 1)',
                }}
              >
                <polygon
                  points={item.box.left}
                  fill={palette.left}
                  stroke={palette.stroke}
                  strokeWidth={isHovered || item.isNext ? '1.35' : '1.05'}
                  strokeLinejoin="round"
                />
                <polygon
                  points={item.box.right}
                  fill={palette.right}
                  stroke={palette.stroke}
                  strokeWidth={isHovered || item.isNext ? '1.35' : '1.05'}
                  strokeLinejoin="round"
                />
                <polygon
                  points={item.box.top}
                  fill={palette.top}
                  stroke={palette.stroke}
                  strokeWidth={isHovered || item.isNext ? '1.35' : '1.05'}
                  strokeLinejoin="round"
                />

                {/* Número da aula discreto na face superior */}
                <text
                  x={item.box.topCenter[0]}
                  y={item.box.topCenter[1] + 2.5}
                  textAnchor="middle"
                  fill={palette.text}
                  fontSize="7.5"
                  fontWeight="700"
                  fontFamily="var(--font-mono)"
                  pointerEvents="none"
                >
                  {String(item.lessonNumber).padStart(2, '0')}
                </text>

                {/* Marcador discreto no topo indicando a aula atual */}
                {item.isNext && (
                  <polygon
                    points={`${item.box.topCenter[0]},${item.box.topCenter[1] - 11} ${
                      item.box.topCenter[0] - 4
                    },${item.box.topCenter[1] - 17} ${item.box.topCenter[0] + 4},${
                      item.box.topCenter[1] - 17
                    }`}
                    fill={isDark ? '#FACC15' : '#CA8A04'}
                  />
                )}
              </g>
            );
          })}
        </svg>
      </div>

      {/* Rodapé limpo e sem pílulas mostrando o progresso e a aula selecionada */}
      <div className="flex items-center justify-between gap-3 border-t border-slate-200/80 bg-white px-4 py-2.5 text-xs dark:border-slate-800 dark:bg-slate-900/90">
        <div className="min-w-0 truncate text-slate-600 dark:text-slate-400">
          <span className="font-mono font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
            Aula {String(activeLesson.number).padStart(2, '0')}
          </span>
          <span aria-hidden="true" className="mx-1.5 text-slate-300 dark:text-slate-700">
            ·
          </span>
          <span className="text-slate-700 dark:text-slate-300">{activeLesson.title}</span>
        </div>

        <div className="flex items-center gap-2 shrink-0 text-[11px] font-medium tabular-nums">
          <span
            className={
              activeIsDone
                ? 'text-emerald-700 dark:text-emerald-400'
                : activeLesson.id === nextLessonId
                  ? 'text-amber-700 dark:text-amber-400'
                  : 'text-slate-500 dark:text-slate-400'
            }
          >
            {activeIsDone
              ? 'Concluída'
              : activeLesson.id === nextLessonId
                ? 'Atual'
                : 'Pendente'}
          </span>
          <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
            /
          </span>
          <span className="font-mono font-semibold text-slate-800 dark:text-slate-200">
            {completedCount}/{totalCount}
          </span>
        </div>
      </div>
    </div>
  );
}
