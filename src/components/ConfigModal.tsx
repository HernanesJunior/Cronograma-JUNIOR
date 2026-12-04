import { useRef, useState, type ChangeEvent } from 'react';
import { X, RotateCcw, Download, Upload, Sun, Moon } from 'lucide-react';
import type { ScheduleConfig } from '../data/joinvilleSyllabus';

interface ConfigModalProps {
  isOpen: boolean;
  config: ScheduleConfig;
  examDate: string;
  theme: 'light' | 'dark';
  onChangeTheme: (theme: 'light' | 'dark') => void;
  onClose: () => void;
  onSaveConfig: (nextConfig: ScheduleConfig, nextExamDate: string) => void;
  onResetProgress: () => void;
  onExportBackup: () => void;
  onImportBackup: (jsonText: string) => boolean;
}

export function ConfigModal({
  isOpen,
  config,
  examDate,
  theme,
  onChangeTheme,
  onClose,
  onSaveConfig,
  onResetProgress,
  onExportBackup,
  onImportBackup
}: ConfigModalProps) {
  const [draft, setDraft] = useState<ScheduleConfig>(config);
  const [draftExamDate, setDraftExamDate] = useState<string>(examDate);
  const [confirmReset, setConfirmReset] = useState(false);
  const [backupFeedback, setBackupFeedback] = useState('');
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  if (!isOpen) return null;

  const handleSave = () => {
    onSaveConfig(draft, draftExamDate);
    onClose();
  };

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const ok = onImportBackup(text);
      setBackupFeedback(
        ok
          ? 'Backup restaurado com sucesso.'
          : 'Arquivo inválido. Selecione um JSON exportado pelo Cronograma JUNIOR.'
      );
    } catch {
      setBackupFeedback('Não foi possível ler o arquivo selecionado.');
    }
    e.target.value = '';
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="config-modal-title"
    >
      <div className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-xl border border-slate-200 bg-white p-6 shadow-xl dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
          <div>
            <h2
              id="config-modal-title"
              className="font-display text-xl font-bold text-slate-900 dark:text-slate-100"
            >
              Configurar Ritmo e Tema
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Ajuste sua carga horária, escolha tela clara ou escura, defina a data da prova e
              faça backup.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar configurações"
            className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mt-6 space-y-6">
          {/* Theme Switcher */}
          <div>
            <span className="block text-sm font-semibold text-slate-900 dark:text-slate-100">
              Aparência da Tela
            </span>
            <div className="mt-2 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => onChangeTheme('light')}
                className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-semibold transition-colors cursor-pointer ${
                  theme === 'light'
                    ? 'border-blue-700 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-200'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                <Sun className="h-4 w-4" />
                <span>Tela Clara</span>
              </button>
              <button
                type="button"
                onClick={() => onChangeTheme('dark')}
                className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-semibold transition-colors cursor-pointer ${
                  theme === 'dark'
                    ? 'border-blue-700 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-200'
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                <Moon className="h-4 w-4" />
                <span>Tela Escura</span>
              </button>
            </div>
          </div>

          <div>
            <span className="block text-sm font-semibold text-slate-900 dark:text-slate-100">
              Duração do Ciclo Completo
            </span>
            <div className="mt-2 grid grid-cols-2 gap-3">
              {([8, 12] as const).map((weeks) => (
                <button
                  key={weeks}
                  type="button"
                  onClick={() => setDraft((prev) => ({ ...prev, totalWeeks: weeks }))}
                  className={`min-h-[44px] rounded-lg border px-4 py-2.5 text-left transition-colors cursor-pointer ${
                    draft.totalWeeks === weeks
                      ? 'border-blue-700 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-200'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  <div className="text-sm font-semibold tabular-nums">{weeks} semanas</div>
                  <div className="text-xs text-slate-600 dark:text-slate-400">
                    {weeks === 8 ? 'Ritmo intensivo pré-prova' : 'Ritmo consolidado gradual'}
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div>
            <span className="block text-sm font-semibold text-slate-900 dark:text-slate-100">
              Horas Líquidas por Dia
            </span>
            <div className="mt-2 grid grid-cols-3 gap-3">
              {([2, 3, 4] as const).map((hours) => (
                <button
                  key={hours}
                  type="button"
                  onClick={() => setDraft((prev) => ({ ...prev, hoursPerDay: hours }))}
                  className={`min-h-[44px] rounded-lg border px-3 py-2.5 text-center transition-colors cursor-pointer ${
                    draft.hoursPerDay === hours
                      ? 'border-blue-700 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-200'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  <div className="font-mono text-sm font-semibold tabular-nums">{hours}h / dia</div>
                  <div className="text-xs text-slate-600 dark:text-slate-400 tabular-nums">
                    {hours} blocos de 60m
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div>
            <span className="block text-sm font-semibold text-slate-900 dark:text-slate-100">
              Dias de Estudo na Semana
            </span>
            <div className="mt-2 grid grid-cols-3 gap-3">
              {(
                [
                  { value: 5, label: 'Seg a Sex', sub: '5 dias úteis' },
                  { value: 6, label: 'Seg a Sáb', sub: '6 dias + revisão' },
                  { value: 7, label: 'Todos os dias', sub: '7 dias corridos' }
                ] as const
              ).map((opt) => (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setDraft((prev) => ({ ...prev, daysPerWeek: opt.value }))}
                  className={`min-h-[44px] rounded-lg border px-3 py-2.5 text-center transition-colors cursor-pointer ${
                    draft.daysPerWeek === opt.value
                      ? 'border-blue-700 bg-blue-50 text-blue-900 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-200'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  <div className="text-sm font-semibold whitespace-nowrap">{opt.label}</div>
                  <div className="text-xs text-slate-600 dark:text-slate-400">{opt.sub}</div>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label
              htmlFor="exam-date-input"
              className="block text-sm font-semibold text-slate-900 dark:text-slate-100"
            >
              Data Alvo da Prova (Opcional)
            </label>
            <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
              Exibe a contagem regressiva de dias no painel inicial.
            </p>
            <div className="mt-2 flex items-center gap-2">
              <input
                id="exam-date-input"
                type="date"
                value={draftExamDate}
                onChange={(e) => setDraftExamDate(e.target.value)}
                className="min-h-[42px] w-full rounded-lg border border-slate-200 bg-slate-50 px-3 font-mono text-sm text-slate-900 focus:border-blue-700 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:border-blue-500 dark:focus:bg-slate-950"
              />
              {draftExamDate && (
                <button
                  type="button"
                  onClick={() => setDraftExamDate('')}
                  className="min-h-[42px] rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 cursor-pointer"
                >
                  Limpar
                </button>
              )}
            </div>
          </div>

          {/* Backup JSON */}
          <div className="border-t border-slate-200 pt-4 dark:border-slate-800">
            <span className="block text-sm font-semibold text-slate-900 dark:text-slate-100">
              Backup dos Meus Dados
            </span>
            <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
              Exporte seu progresso, caderno de erros, notas e registros do TAF para outro aparelho.
            </p>
            <div className="mt-3 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={onExportBackup}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 cursor-pointer"
              >
                <Download className="h-4 w-4 text-slate-600 dark:text-slate-400" />
                <span>Baixar Backup (.json)</span>
              </button>

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 cursor-pointer"
              >
                <Upload className="h-4 w-4 text-slate-600 dark:text-slate-400" />
                <span>Importar Backup</span>
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="application/json,.json"
                onChange={handleFileChange}
                className="hidden"
              />
            </div>
            {backupFeedback && (
              <p className="mt-2 text-xs font-medium text-blue-700 dark:text-blue-400">
                {backupFeedback}
              </p>
            )}
          </div>

          <div className="border-t border-slate-200 pt-4 dark:border-slate-800">
            {!confirmReset ? (
              <button
                type="button"
                onClick={() => setConfirmReset(true)}
                className="inline-flex min-h-[40px] items-center gap-2 text-sm font-medium text-slate-600 transition-colors hover:text-red-700 dark:text-slate-400 dark:hover:text-red-400 cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" />
                Limpar progresso salvo neste navegador
              </button>
            ) : (
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-red-200 bg-red-50 p-3 dark:border-red-900/60 dark:bg-red-950/40">
                <span className="text-xs font-medium text-red-900 dark:text-red-200">
                  Deseja zerar sessões, simulados, notas e TAF?
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="min-h-[36px] rounded-md border border-slate-300 bg-white px-3 py-1 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 cursor-pointer"
                  >
                    Cancelar
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onResetProgress();
                      setConfirmReset(false);
                      onClose();
                    }}
                    className="min-h-[36px] rounded-md bg-red-700 px-3 py-1 text-xs font-semibold text-white hover:bg-red-800 cursor-pointer"
                  >
                    Confirmar limpeza
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        <div className="mt-6 flex items-center justify-end gap-3 border-t border-slate-200 pt-4 dark:border-slate-800">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[40px] rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 cursor-pointer"
          >
            Cancelar
          </button>
          <button
            type="button"
            onClick={handleSave}
            className="min-h-[40px] rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-800 dark:bg-blue-600 dark:hover:bg-blue-500 cursor-pointer"
          >
            Aplicar Alterações
          </button>
        </div>
      </div>
    </div>
  );
}
