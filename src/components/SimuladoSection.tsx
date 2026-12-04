import { useMemo, useState } from 'react';
import { CheckCircle2, XCircle, RotateCcw, ArrowRight, BookmarkPlus } from 'lucide-react';
import { SUBJECTS, type SubjectId } from '../data/joinvilleSyllabus';
import { SIMULADO_QUESTIONS } from '../data/simuladoQuestions';

interface SimuladoSectionProps {
  onRecordResult: (subjectId: SubjectId, correct: number, total: number) => void;
  onAddErrorNote: (subjectId: SubjectId, title: string, content: string) => void;
}

export function SimuladoSection({ onRecordResult, onAddErrorNote }: SimuladoSectionProps) {
  const [filterSubject, setFilterSubject] = useState<SubjectId | 'all'>('all');
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [savedRoundKeys, setSavedRoundKeys] = useState<string[]>([]);
  const [notedIds, setNotedIds] = useState<string[]>([]);

  const questions = useMemo(() => {
    if (filterSubject === 'all') return SIMULADO_QUESTIONS;
    return SIMULADO_QUESTIONS.filter((q) => q.subjectId === filterSubject);
  }, [filterSubject]);

  const activeQuestion = questions[currentIndex] ?? questions[0];
  const subjectMap = useMemo(() => new Map(SUBJECTS.map((s) => [s.id, s])), []);

  const roundStats = useMemo(() => {
    let answered = 0;
    let correct = 0;
    questions.forEach((q) => {
      if (answers[q.id] !== undefined) {
        answered += 1;
        if (answers[q.id] === q.correctIndex) correct += 1;
      }
    });
    return { answered, correct, total: questions.length };
  }, [questions, answers]);

  const handleFilterChange = (next: SubjectId | 'all') => {
    setFilterSubject(next);
    setCurrentIndex(0);
  };

  const handleSelectOption = (questionId: string, optionIndex: number) => {
    if (answers[questionId] !== undefined) return;
    setAnswers((prev) => ({ ...prev, [questionId]: optionIndex }));
  };

  const handleResetQuiz = () => {
    const nextAnswers = { ...answers };
    questions.forEach((q) => {
      delete nextAnswers[q.id];
    });
    setAnswers(nextAnswers);
    setCurrentIndex(0);
  };

  const handleSaveToPerformance = () => {
    if (roundStats.answered === 0) return;

    const grouped: Record<SubjectId, { correct: number; total: number }> = {
      especificos: { correct: 0, total: 0 },
      joinville: { correct: 0, total: 0 },
      portugues: { correct: 0, total: 0 },
      matematica: { correct: 0, total: 0 }
    };

    questions.forEach((q) => {
      if (answers[q.id] !== undefined) {
        grouped[q.subjectId].total += 1;
        if (answers[q.id] === q.correctIndex) {
          grouped[q.subjectId].correct += 1;
        }
      }
    });

    (Object.keys(grouped) as SubjectId[]).forEach((subId) => {
      const bucket = grouped[subId];
      if (bucket.total > 0) {
        onRecordResult(subId, bucket.correct, bucket.total);
      }
    });

    const roundKey = `${filterSubject}-${roundStats.answered}-${roundStats.correct}`;
    setSavedRoundKeys((prev) => [...prev, roundKey]);
  };

  const currentRoundKey = `${filterSubject}-${roundStats.answered}-${roundStats.correct}`;
  const isRoundSaved = savedRoundKeys.includes(currentRoundKey);

  if (!activeQuestion) return null;

  const selectedOption = answers[activeQuestion.id];
  const isAnswered = selectedOption !== undefined;
  const isCorrect = isAnswered && selectedOption === activeQuestion.correctIndex;
  const isNoted = notedIds.includes(activeQuestion.id);

  return (
    <section
      id="simulado"
      className="scroll-mt-20 border-t border-slate-200 bg-white py-12 sm:py-16 dark:border-slate-800 dark:bg-slate-950"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-blue-700 dark:text-blue-400">
              Treino comentado estilo Instituto AOCP
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-3xl text-balance">
              Simulado Interativo com Correção na Hora
            </h2>
            <p className="mt-2 text-base text-slate-600 dark:text-slate-300">
              Pratique questões comentadas sobre a legislação de Joinville e envie sua pontuação
              direto para o painel de desempenho.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-medium text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 tabular-nums">
              Respondidas: {roundStats.answered}/{roundStats.total} · Acertos: {roundStats.correct}
            </div>
            <button
              type="button"
              onClick={handleSaveToPerformance}
              disabled={roundStats.answered === 0 || isRoundSaved}
              className={`min-h-[40px] rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                roundStats.answered === 0
                  ? 'border border-slate-200 bg-slate-100 text-slate-400 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-500 cursor-not-allowed'
                  : isRoundSaved
                  ? 'border border-emerald-300 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                  : 'bg-blue-700 text-white hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500'
              }`}
            >
              {isRoundSaved ? 'Resultado salvo no desempenho' : 'Salvar no meu desempenho'}
            </button>
          </div>
        </div>

        {/* Subject Filter Tabs */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-5 dark:border-slate-800">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => handleFilterChange('all')}
              className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                filterSubject === 'all'
                  ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-950'
                  : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              Simulado Geral ({SIMULADO_QUESTIONS.length})
            </button>
            {SUBJECTS.map((sub) => (
              <button
                key={sub.id}
                type="button"
                onClick={() => handleFilterChange(sub.id)}
                className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  filterSubject === sub.id
                    ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-950'
                    : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                {sub.shortName}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={handleResetQuiz}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Refazer bloco</span>
          </button>
        </div>

        {/* Question Card */}
        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600 dark:text-slate-400">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-semibold text-blue-700 dark:text-blue-400">
                    {subjectMap.get(activeQuestion.subjectId)?.shortName}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{activeQuestion.topicTag}</span>
                </div>
                <span className="font-mono font-medium text-slate-700 dark:text-slate-300 tabular-nums">
                  Questão {currentIndex + 1} de {questions.length}
                </span>
              </div>

              <p className="mt-4 text-base font-medium leading-relaxed text-slate-900 dark:text-slate-100">
                {activeQuestion.statement}
              </p>

              <div className="mt-5 space-y-2.5">
                {activeQuestion.options.map((opt, idx) => {
                  const isChosen = selectedOption === idx;
                  const isRightAnswer = idx === activeQuestion.correctIndex;

                  let stateClasses =
                    'border-slate-200 bg-slate-50 text-slate-800 hover:border-slate-300 hover:bg-slate-100 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-200 dark:hover:border-slate-700 dark:hover:bg-slate-800';

                  if (isAnswered) {
                    if (isRightAnswer) {
                      stateClasses =
                        'border-emerald-400 bg-emerald-50 text-emerald-950 dark:border-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-100';
                    } else if (isChosen && !isRightAnswer) {
                      stateClasses =
                        'border-red-300 bg-red-50 text-red-950 dark:border-red-800 dark:bg-red-950/60 dark:text-red-100';
                    } else {
                      stateClasses =
                        'border-slate-200 bg-white text-slate-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-500';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={isAnswered}
                      onClick={() => handleSelectOption(activeQuestion.id, idx)}
                      className={`flex w-full min-h-[46px] items-center justify-between gap-3 rounded-lg border px-4 py-3 text-left text-sm transition-colors ${stateClasses} ${
                        !isAnswered ? 'cursor-pointer' : 'cursor-default'
                      }`}
                    >
                      <span>{opt}</span>
                      {isAnswered && isRightAnswer && (
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-400" />
                      )}
                      {isAnswered && isChosen && !isRightAnswer && (
                        <XCircle className="h-4 w-4 shrink-0 text-red-700 dark:text-red-400" />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Explanation */}
              {isAnswered && (
                <div className="mt-5 rounded-lg border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 text-xs font-bold ${
                        isCorrect
                          ? 'text-emerald-800 dark:text-emerald-400'
                          : 'text-red-800 dark:text-red-400'
                      }`}
                    >
                      {isCorrect ? (
                        <>
                          <CheckCircle2 className="h-4 w-4" />
                          <span>Resposta Correta</span>
                        </>
                      ) : (
                        <>
                          <XCircle className="h-4 w-4" />
                          <span>Resposta Incorreta</span>
                        </>
                      )}
                    </span>

                    <button
                      type="button"
                      disabled={isNoted}
                      onClick={() => {
                        onAddErrorNote(
                          activeQuestion.subjectId,
                          activeQuestion.topicTag,
                          activeQuestion.explanation
                        );
                        setNotedIds((prev) => [...prev, activeQuestion.id]);
                      }}
                      className="inline-flex min-h-[34px] items-center gap-1.5 text-xs font-semibold text-blue-700 hover:underline underline-offset-4 disabled:text-emerald-700 disabled:no-underline dark:text-blue-400 dark:disabled:text-emerald-400 cursor-pointer"
                    >
                      <BookmarkPlus className="h-3.5 w-3.5" />
                      <span>
                        {isNoted ? 'Salvo no Caderno de Erros' : 'Enviar ao Caderno de Erros'}
                      </span>
                    </button>
                  </div>

                  <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    {activeQuestion.explanation}
                  </p>
                </div>
              )}

              {/* Navigation Controls */}
              <div className="mt-6 flex items-center justify-between border-t border-slate-200 pt-4 dark:border-slate-800">
                <button
                  type="button"
                  disabled={currentIndex === 0}
                  onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
                  className="min-h-[40px] rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 cursor-pointer disabled:cursor-not-allowed"
                >
                  Anterior
                </button>

                <button
                  type="button"
                  disabled={currentIndex >= questions.length - 1}
                  onClick={() => setCurrentIndex((i) => Math.min(questions.length - 1, i + 1))}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 disabled:opacity-40 dark:bg-blue-600 dark:hover:bg-blue-500 cursor-pointer disabled:cursor-not-allowed"
                >
                  <span>Próxima questão</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Question Navigator Grid */}
          <div className="lg:col-span-4">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-900">
              <h3 className="font-display text-sm font-bold text-slate-900 dark:text-slate-100">
                Navegação do Simulado
              </h3>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                Clique em qualquer número para ir direto à questão.
              </p>

              <div className="mt-4 grid grid-cols-5 gap-2">
                {questions.map((q, idx) => {
                  const chosen = answers[q.id];
                  const answered = chosen !== undefined;
                  const right = answered && chosen === q.correctIndex;
                  const active = idx === currentIndex;

                  return (
                    <button
                      key={q.id}
                      type="button"
                      onClick={() => setCurrentIndex(idx)}
                      className={`min-h-[40px] rounded-lg border font-mono text-xs font-semibold tabular-nums transition-colors cursor-pointer ${
                        active
                          ? 'border-blue-700 bg-blue-700 text-white dark:border-blue-500 dark:bg-blue-600'
                          : !answered
                          ? 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-300 dark:hover:bg-slate-800'
                          : right
                          ? 'border-emerald-300 bg-emerald-50 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-200'
                          : 'border-red-300 bg-red-50 text-red-900 dark:border-red-800 dark:bg-red-950/60 dark:text-red-200'
                      }`}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>

              <div className="mt-5 space-y-1.5 border-t border-slate-200 pt-4 text-xs text-slate-600 dark:border-slate-800 dark:text-slate-400">
                <div>Azul: Questão em tela</div>
                <div>Verde: Acertou na hora</div>
                <div>Vermelho: Errou (leia o comentário)</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
