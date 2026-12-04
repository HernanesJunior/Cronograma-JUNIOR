import { useMemo, useState } from 'react';
import { CheckCircle2, ChevronDown, ChevronUp, Circle, ExternalLink } from 'lucide-react';
import {
  FREE_RESOURCES,
  SUBJECTS,
  SYLLABUS_TOPICS,
  type SubjectId
} from '../data/joinvilleSyllabus';

interface SyllabusMatrixProps {
  completedTopicIds: string[];
  onToggleTopic: (topicId: string) => void;
}

export function SyllabusMatrix({ completedTopicIds, onToggleTopic }: SyllabusMatrixProps) {
  const [activeSubject, setActiveSubject] = useState<SubjectId>('especificos');
  const [expandedTopicIds, setExpandedTopicIds] = useState<string[]>(['top-esp-1', 'top-esp-2']);

  const completedSet = useMemo(() => new Set(completedTopicIds), [completedTopicIds]);
  const resourceMap = useMemo(() => new Map(FREE_RESOURCES.map((res) => [res.id, res])), []);

  const toggleExpand = (topicId: string) => {
    setExpandedTopicIds((prev) =>
      prev.includes(topicId) ? prev.filter((id) => id !== topicId) : [...prev, topicId]
    );
  };

  const currentSubject = SUBJECTS.find((s) => s.id === activeSubject) ?? SUBJECTS[0];
  const currentTopics = SYLLABUS_TOPICS.filter((t) => t.subjectId === activeSubject);

  return (
    <section
      id="edital"
      className="scroll-mt-20 border-t border-slate-200 bg-slate-50 py-12 sm:py-16 dark:border-slate-800 dark:bg-slate-900"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-blue-700 dark:text-blue-400">
            Referência Edital nº 004/2019-SGP · Banca Instituto AOCP
          </p>
          <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-3xl text-balance">
            Estrutura da Prova, Pesos e Edital Verticalizado
          </h2>
          <p className="mt-2 text-base text-slate-600 dark:text-slate-300">
            A prova objetiva soma 100 pontos distribuídos em 35 questões. Entender os pesos evita
            desperdiçar horas em matérias secundárias antes de dominar a legislação.
          </p>
        </div>

        {/* Weight Distribution Cards */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {SUBJECTS.map((sub) => {
            const subTopics = SYLLABUS_TOPICS.filter((t) => t.subjectId === sub.id);
            const subDone = subTopics.filter((t) => completedSet.has(t.id)).length;
            const isSelected = sub.id === activeSubject;

            return (
              <button
                key={sub.id}
                type="button"
                onClick={() => setActiveSubject(sub.id)}
                className={`flex flex-col justify-between rounded-xl border p-5 text-left transition-colors cursor-pointer ${
                  isSelected
                    ? 'border-blue-700 bg-white ring-1 ring-blue-700 dark:border-blue-500 dark:bg-slate-950 dark:ring-blue-500'
                    : 'border-slate-200 bg-white hover:border-slate-300 dark:border-slate-800 dark:bg-slate-950 dark:hover:border-slate-700'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs font-medium text-slate-600 dark:text-slate-400 tabular-nums">
                    <span>{sub.questions} questões</span>
                    <span aria-hidden="true">·</span>
                    <span>Peso {sub.weight}</span>
                  </div>
                  <h3 className="mt-2 font-display text-base font-bold text-slate-900 dark:text-slate-100">
                    {sub.shortName}
                  </h3>
                </div>

                <div className="mt-5">
                  <div className="flex items-baseline justify-between">
                    <span className="font-mono text-2xl font-semibold text-slate-900 dark:text-slate-100 tabular-nums">
                      {sub.maxPoints} pts
                    </span>
                    <span className="font-mono text-xs font-medium text-slate-600 dark:text-slate-400 tabular-nums">
                      {sub.sharePercent}% da nota
                    </span>
                  </div>

                  <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                    <div
                      className={`h-full rounded-full ${
                        isSelected
                          ? 'bg-blue-700 dark:bg-blue-500'
                          : 'bg-slate-400 dark:bg-slate-600'
                      }`}
                      style={{ width: `${sub.sharePercent}%` }}
                    />
                  </div>

                  <div className="mt-2.5 text-xs text-slate-600 dark:text-slate-400 tabular-nums">
                    {subDone}/{subTopics.length} tópicos dominados
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Subject Verticalized Checklist */}
        <div className="mt-6 rounded-xl border border-slate-200 bg-white overflow-hidden dark:border-slate-800 dark:bg-slate-950">
          <div className="border-b border-slate-200 bg-slate-50 px-5 py-4 sm:px-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="font-display text-lg font-bold text-slate-900 dark:text-slate-100">
                  {currentSubject.name}
                </h3>
                <p className="mt-1 text-sm text-slate-600 dark:text-slate-300 max-w-3xl">
                  {currentSubject.studyTip}
                </p>
              </div>
              <div className="text-xs font-medium text-slate-600 dark:text-slate-400 tabular-nums whitespace-nowrap shrink-0">
                {currentTopics.filter((t) => completedSet.has(t.id)).length} de{' '}
                {currentTopics.length} tópicos marcados
              </div>
            </div>
          </div>

          <div className="divide-y divide-slate-200 dark:divide-slate-800">
            {currentTopics.map((topic) => {
              const isDone = completedSet.has(topic.id);
              const isExpanded = expandedTopicIds.includes(topic.id);
              const linkedResources = topic.resourceIds
                .map((id) => resourceMap.get(id))
                .filter((r): r is NonNullable<typeof r> => Boolean(r));

              return (
                <div key={topic.id} className="p-5 sm:px-6">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-start gap-3.5">
                      <button
                        type="button"
                        onClick={() => onToggleTopic(topic.id)}
                        aria-label={
                          isDone
                            ? `Desmarcar tópico ${topic.title}`
                            : `Marcar tópico ${topic.title} como dominado`
                        }
                        className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 cursor-pointer"
                      >
                        {isDone ? (
                          <CheckCircle2 className="h-5 w-5 text-emerald-700 dark:text-emerald-400" />
                        ) : (
                          <Circle className="h-5 w-5 text-slate-400 dark:text-slate-500" />
                        )}
                      </button>

                      <div>
                        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600 dark:text-slate-400">
                          <span className="font-semibold text-slate-800 dark:text-slate-200">
                            Prioridade {topic.priority}
                          </span>
                          {isDone && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                                Dominado
                              </span>
                            </>
                          )}
                        </div>
                        <h4 className="mt-0.5 font-display text-base font-semibold text-slate-900 dark:text-slate-100">
                          {topic.title}
                        </h4>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleExpand(topic.id)}
                      aria-expanded={isExpanded}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>{isExpanded ? 'Ocultar' : 'Detalhes'}</span>
                      {isExpanded ? (
                        <ChevronUp className="h-3.5 w-3.5" />
                      ) : (
                        <ChevronDown className="h-3.5 w-3.5" />
                      )}
                    </button>
                  </div>

                  {isExpanded && (
                    <div className="mt-3 pl-13.5 space-y-3">
                      <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                        {topic.details}
                      </p>

                      {linkedResources.length > 0 && (
                        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1">
                          {linkedResources.map((res) => (
                            <a
                              key={res.id}
                              href={res.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 underline-offset-4 hover:text-blue-900 hover:underline dark:text-blue-400 dark:hover:text-blue-300"
                            >
                              <span>{res.title}</span>
                              <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
