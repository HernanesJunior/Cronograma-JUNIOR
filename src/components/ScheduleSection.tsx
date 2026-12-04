import { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  Circle,
  ExternalLink,
  Pause,
  Play,
  RotateCcw,
  Clock,
  Printer
} from 'lucide-react';
import {
  FREE_RESOURCES,
  SUBJECTS,
  type StudyWeek,
  type SubjectId
} from '../data/joinvilleSyllabus';

interface ScheduleSectionProps {
  weeks: StudyWeek[];
  completedBlockIds: string[];
  onToggleBlock: (blockId: string) => void;
  selectedWeek: number;
  onSelectWeek: (week: number) => void;
}

export function ScheduleSection({
  weeks,
  completedBlockIds,
  onToggleBlock,
  selectedWeek,
  onSelectWeek
}: ScheduleSectionProps) {
  const [subjectFilter, setSubjectFilter] = useState<SubjectId | 'all'>('all');
  const [selectedDayIndex, setSelectedDayIndex] = useState<number | 'all'>('all');

  const [timerPresetMinutes, setTimerPresetMinutes] = useState<25 | 50>(50);
  const [secondsLeft, setSecondsLeft] = useState<number>(50 * 60);
  const [isRunning, setIsRunning] = useState<boolean>(false);

  useEffect(() => {
    if (!isRunning) return;
    const interval = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setIsRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [isRunning]);

  const handleSwitchPreset = (minutes: 25 | 50) => {
    setIsRunning(false);
    setTimerPresetMinutes(minutes);
    setSecondsLeft(minutes * 60);
  };

  const handleResetTimer = () => {
    setIsRunning(false);
    setSecondsLeft(timerPresetMinutes * 60);
  };

  const formattedTime = useMemo(() => {
    const mins = Math.floor(secondsLeft / 60);
    const secs = secondsLeft % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  }, [secondsLeft]);

  const currentWeek = weeks.find((w) => w.weekNumber === selectedWeek) ?? weeks[0];
  const completedSet = useMemo(() => new Set(completedBlockIds), [completedBlockIds]);
  const resourceMap = useMemo(() => new Map(FREE_RESOURCES.map((res) => [res.id, res])), []);
  const subjectMap = useMemo(() => new Map(SUBJECTS.map((s) => [s.id, s])), []);

  const weekStats = useMemo(() => {
    if (!currentWeek) return { total: 0, done: 0 };
    let total = 0;
    let done = 0;
    currentWeek.days.forEach((day) => {
      day.blocks.forEach((b) => {
        total += 1;
        if (completedSet.has(b.id)) done += 1;
      });
    });
    return { total, done };
  }, [currentWeek, completedSet]);

  const filteredDays = useMemo(() => {
    if (!currentWeek) return [];
    return currentWeek.days
      .filter((day) => selectedDayIndex === 'all' || day.dayIndex === selectedDayIndex)
      .map((day) => ({
        ...day,
        blocks: day.blocks.filter(
          (block) => subjectFilter === 'all' || block.subjectId === subjectFilter
        )
      }))
      .filter((day) => day.blocks.length > 0);
  }, [currentWeek, selectedDayIndex, subjectFilter]);

  if (!currentWeek) return null;

  const weekProgressPct =
    weekStats.total > 0 ? Math.round((weekStats.done / weekStats.total) * 100) : 0;

  return (
    <section
      id="cronograma"
      className="scroll-mt-20 border-t border-slate-200 bg-white py-12 sm:py-16 dark:border-slate-800 dark:bg-slate-950"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-blue-700 dark:text-blue-400">
              Plano semanal ponderado pelo peso da prova
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-3xl text-balance">
              Cronograma Interativo por Semana
            </h2>
            <p className="mt-2 text-base text-slate-600 dark:text-slate-300">
              Marque cada bloco concluído para salvar seu avanço e ativar a revisão espaçada, ou
              imprima a semana em PDF para estudar offline.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 print:hidden">
            {/* Functional Study Session Timer */}
            <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 sm:min-w-[320px] dark:border-slate-800 dark:bg-slate-900">
              <div>
                <div className="flex items-center gap-2 text-xs font-medium text-slate-600 dark:text-slate-400">
                  <Clock className="h-3.5 w-3.5 text-slate-500 dark:text-slate-400" />
                  <span>Cronômetro de Sessão</span>
                  <span aria-hidden="true">·</span>
                  <button
                    type="button"
                    onClick={() => handleSwitchPreset(25)}
                    className={`underline-offset-2 hover:underline cursor-pointer ${
                      timerPresetMinutes === 25
                        ? 'font-semibold text-blue-700 dark:text-blue-400'
                        : 'text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    25m
                  </button>
                  <span aria-hidden="true">/</span>
                  <button
                    type="button"
                    onClick={() => handleSwitchPreset(50)}
                    className={`underline-offset-2 hover:underline cursor-pointer ${
                      timerPresetMinutes === 50
                        ? 'font-semibold text-blue-700 dark:text-blue-400'
                        : 'text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    50m
                  </button>
                </div>
                <div className="mt-0.5 font-mono text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-100 tabular-nums">
                  {formattedTime}
                </div>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsRunning((r) => !r)}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800 dark:bg-blue-600 dark:hover:bg-blue-500 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {isRunning ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                  <span>{isRunning ? 'Pausar' : 'Iniciar'}</span>
                </button>
                <button
                  type="button"
                  onClick={handleResetTimer}
                  aria-label="Reiniciar cronômetro"
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 cursor-pointer"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Printer className="h-4 w-4 text-slate-600 dark:text-slate-400" />
              <span>Imprimir / PDF</span>
            </button>
          </div>
        </div>

        {/* Week Selector Tabs */}
        <div className="mt-8 flex items-center gap-1.5 overflow-x-auto pb-2 print:hidden">
          {weeks.map((week) => {
            const weekDone = week.days.reduce(
              (acc, d) => acc + d.blocks.filter((b) => completedSet.has(b.id)).length,
              0
            );
            const weekTotal = week.days.reduce((acc, d) => acc + d.blocks.length, 0);
            const isComplete = weekTotal > 0 && weekDone === weekTotal;
            const isActive = week.weekNumber === selectedWeek;

            return (
              <button
                key={week.weekNumber}
                type="button"
                onClick={() => {
                  onSelectWeek(week.weekNumber);
                  setSelectedDayIndex('all');
                }}
                className={`min-h-[40px] rounded-lg border px-3.5 py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'border-blue-700 bg-blue-700 text-white dark:border-blue-600 dark:bg-blue-600'
                    : isComplete
                    ? 'border-emerald-200 bg-emerald-50 text-emerald-900 hover:bg-emerald-100 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-200 dark:hover:bg-emerald-900/60'
                    : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                <span className="tabular-nums">Semana {week.weekNumber}</span>
                {isComplete && !isActive ? ' · Concluída' : ''}
              </button>
            );
          })}
        </div>

        {/* Selected Week Summary & Filters */}
        <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-600 dark:text-slate-400">
                <span>Semana {currentWeek.weekNumber}</span>
                <span aria-hidden="true">·</span>
                <span>{currentWeek.phaseTitle}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums text-slate-800 dark:text-slate-200">
                  {weekStats.done}/{weekStats.total} blocos ({weekProgressPct}%)
                </span>
              </div>
              <p className="mt-1.5 text-sm text-slate-700 dark:text-slate-300 max-w-3xl">
                {currentWeek.objective}
              </p>
            </div>

            <div className="w-full md:w-48 shrink-0">
              <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                <div
                  className="h-full rounded-full bg-blue-700 dark:bg-blue-500 transition-[width] duration-300"
                  style={{ width: `${weekProgressPct}%` }}
                />
              </div>
            </div>
          </div>

          {/* Filter Row */}
          <div className="mt-5 flex flex-col gap-3 border-t border-slate-200 pt-4 lg:flex-row lg:items-center lg:justify-between dark:border-slate-800 print:hidden">
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setSubjectFilter('all')}
                className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  subjectFilter === 'all'
                    ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-950'
                    : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                Todas as matérias
              </button>
              {SUBJECTS.map((sub) => (
                <button
                  key={sub.id}
                  type="button"
                  onClick={() => setSubjectFilter(sub.id)}
                  className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    subjectFilter === sub.id
                      ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-950'
                      : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  {sub.shortName}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1 overflow-x-auto">
              <button
                type="button"
                onClick={() => setSelectedDayIndex('all')}
                className={`min-h-[36px] rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedDayIndex === 'all'
                    ? 'bg-blue-700 text-white dark:bg-blue-600'
                    : 'bg-white text-slate-600 border border-slate-200 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                Semana inteira
              </button>
              {currentWeek.days.map((day) => (
                <button
                  key={day.dayIndex}
                  type="button"
                  onClick={() => setSelectedDayIndex(day.dayIndex)}
                  className={`min-h-[36px] rounded-md px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    selectedDayIndex === day.dayIndex
                      ? 'bg-blue-700 text-white dark:bg-blue-600'
                      : 'bg-white text-slate-600 border border-slate-200 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300 dark:hover:text-white'
                  }`}
                >
                  {day.shortDay}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Daily Study Blocks */}
        <div className="mt-6 space-y-6">
          {filteredDays.length === 0 ? (
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-8 text-center dark:border-slate-800 dark:bg-slate-900">
              <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
                Nenhum bloco encontrado para o filtro selecionado neste dia.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSubjectFilter('all');
                  setSelectedDayIndex('all');
                }}
                className="mt-3 min-h-[40px] rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 cursor-pointer"
              >
                Mostrar todos os dias e matérias
              </button>
            </div>
          ) : (
            filteredDays.map((day) => {
              const dayDoneCount = day.blocks.filter((b) => completedSet.has(b.id)).length;
              return (
                <div
                  key={day.dayIndex}
                  className="rounded-xl border border-slate-200 bg-white overflow-hidden dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-50 px-5 py-3 dark:border-slate-800 dark:bg-slate-900/80">
                    <h3 className="font-display text-base font-bold text-slate-900 dark:text-slate-100">
                      {day.dayName}
                    </h3>
                    <div className="flex items-center gap-2 text-xs font-medium text-slate-600 dark:text-slate-400 tabular-nums">
                      <span>{day.blocks.length} sessões</span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {dayDoneCount}/{day.blocks.length} concluídas
                      </span>
                    </div>
                  </div>

                  <div className="divide-y divide-slate-200 dark:divide-slate-800">
                    {day.blocks.map((block) => {
                      const isDone = completedSet.has(block.id);
                      const subInfo = subjectMap.get(block.subjectId);
                      const blockResources = block.resourceIds
                        .map((id) => resourceMap.get(id))
                        .filter((r): r is NonNullable<typeof r> => Boolean(r));

                      return (
                        <div
                          key={block.id}
                          className={`flex flex-col gap-4 p-5 transition-colors sm:flex-row sm:items-start sm:justify-between ${
                            isDone
                              ? 'bg-emerald-50/40 dark:bg-emerald-950/25'
                              : 'bg-white dark:bg-slate-900'
                          }`}
                        >
                          <div className="flex items-start gap-3.5">
                            <button
                              type="button"
                              onClick={() => onToggleBlock(block.id)}
                              aria-label={
                                isDone
                                  ? `Desmarcar ${block.title} como concluído`
                                  : `Marcar ${block.title} como concluído`
                              }
                              className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800 cursor-pointer"
                            >
                              {isDone ? (
                                <CheckCircle2 className="h-6 w-6 text-emerald-700 dark:text-emerald-400" />
                              ) : (
                                <Circle className="h-6 w-6 text-slate-400 dark:text-slate-500" />
                              )}
                            </button>

                            <div className="min-w-0">
                              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600 dark:text-slate-400">
                                <span className="font-semibold text-slate-800 dark:text-slate-200">
                                  {subInfo?.shortName}
                                </span>
                                <span aria-hidden="true">·</span>
                                <span>{block.activityType}</span>
                                <span aria-hidden="true">·</span>
                                <span className="font-mono tabular-nums">
                                  {block.durationMinutes} min
                                </span>
                                {isDone && (
                                  <>
                                    <span aria-hidden="true">·</span>
                                    <span className="font-semibold text-emerald-700 dark:text-emerald-400">
                                      Concluído
                                    </span>
                                  </>
                                )}
                              </div>

                              <h4
                                className={`mt-1 font-display text-base font-semibold ${
                                  isDone
                                    ? 'text-slate-600 line-through dark:text-slate-400'
                                    : 'text-slate-900 dark:text-slate-100'
                                }`}
                              >
                                {block.title}
                              </h4>
                              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                                {block.focusTopic}
                              </p>

                              {blockResources.length > 0 && (
                                <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2">
                                  {blockResources.map((res) => (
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
                          </div>

                          <div className="sm:pl-4 shrink-0 print:hidden">
                            <button
                              type="button"
                              onClick={() => onToggleBlock(block.id)}
                              className={`min-h-[40px] rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                                isDone
                                  ? 'border-emerald-300 bg-white text-emerald-800 hover:bg-emerald-50 dark:border-emerald-800 dark:bg-slate-950 dark:text-emerald-300 dark:hover:bg-emerald-950/60'
                                  : 'border-slate-200 bg-slate-50 text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700'
                              }`}
                            >
                              {isDone ? 'Concluído' : 'Marcar feito'}
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </section>
  );
}
