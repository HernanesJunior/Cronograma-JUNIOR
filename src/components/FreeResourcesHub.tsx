import { useMemo, useState } from 'react';
import { ExternalLink, Search } from 'lucide-react';
import {
  FREE_RESOURCES,
  SUBJECTS,
  type ResourceKind,
  type SubjectId
} from '../data/joinvilleSyllabus';

const KINDS: Array<ResourceKind | 'Todos'> = [
  'Todos',
  'Lei Oficial',
  'Curso Grátis',
  'Questões & Provas',
  'Apostila & Resumo',
  'Vídeo-aula'
];

export function FreeResourcesHub() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSubject, setSelectedSubject] = useState<SubjectId | 'geral' | 'all'>('all');
  const [selectedKind, setSelectedKind] = useState<ResourceKind | 'Todos'>('Todos');

  const subjectLabelMap = useMemo(() => {
    const map = new Map<string, string>();
    SUBJECTS.forEach((s) => map.set(s.id, s.shortName));
    map.set('geral', 'Provas e Banca AOCP');
    return map;
  }, []);

  const filteredResources = useMemo(() => {
    const normalized = searchQuery.trim().toLowerCase();
    return FREE_RESOURCES.filter((res) => {
      if (selectedSubject !== 'all' && res.subjectId !== selectedSubject) return false;
      if (selectedKind !== 'Todos' && res.kind !== selectedKind) return false;
      if (!normalized) return true;
      return (
        res.title.toLowerCase().includes(normalized) ||
        res.provider.toLowerCase().includes(normalized) ||
        res.description.toLowerCase().includes(normalized)
      );
    });
  }, [searchQuery, selectedSubject, selectedKind]);

  return (
    <section
      id="materiais"
      className="scroll-mt-20 border-t border-slate-200 bg-white py-12 sm:py-16 dark:border-slate-800 dark:bg-slate-950"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-blue-700 dark:text-blue-400">
              Fontes oficiais e plataformas sem custo
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-3xl text-balance">
              Biblioteca Gratuita para o Concurso
            </h2>
            <p className="mt-2 text-base text-slate-600 dark:text-slate-300">
              Links diretos para legislação federal no Planalto, leis municipais de Joinville,
              cursos gratuitos completos e cadernos de provas anteriores.
            </p>
          </div>

          <div className="relative w-full lg:w-80">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400 dark:text-slate-500"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar lei, matéria ou portal..."
              aria-label="Buscar materiais gratuitos"
              className="min-h-[42px] w-full rounded-lg border border-slate-200 bg-slate-50 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-500 focus:border-blue-700 focus:bg-white focus:outline-none dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-400 dark:focus:border-blue-500 dark:focus:bg-slate-900"
            />
          </div>
        </div>

        {/* Filter Controls */}
        <div className="mt-6 flex flex-col gap-3 border-b border-slate-200 pb-6 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800">
          <div className="flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              onClick={() => setSelectedSubject('all')}
              className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedSubject === 'all'
                  ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-950'
                  : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              Tudo ({FREE_RESOURCES.length})
            </button>
            {SUBJECTS.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setSelectedSubject(s.id)}
                className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedSubject === s.id
                    ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-950'
                    : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                {s.shortName}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setSelectedSubject('geral')}
              className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedSubject === 'geral'
                  ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-950'
                  : 'border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              Provas e Banca
            </button>
          </div>

          <div className="flex items-center gap-2">
            <label
              htmlFor="kind-filter"
              className="text-xs font-medium text-slate-600 dark:text-slate-400 shrink-0"
            >
              Formato:
            </label>
            <select
              id="kind-filter"
              value={selectedKind}
              onChange={(e) => setSelectedKind(e.target.value as ResourceKind | 'Todos')}
              className="min-h-[36px] rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-medium text-slate-800 focus:border-blue-700 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:focus:border-blue-500"
            >
              {KINDS.map((kind) => (
                <option key={kind} value={kind}>
                  {kind}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Resource Grid */}
        {filteredResources.length === 0 ? (
          <div className="mt-8 rounded-xl border border-slate-200 bg-slate-50 p-8 text-center dark:border-slate-800 dark:bg-slate-900">
            <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
              Nenhum link gratuito corresponde aos filtros atuais.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedSubject('all');
                setSelectedKind('Todos');
              }}
              className="mt-3 min-h-[40px] rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 cursor-pointer"
            >
              Limpar filtros
            </button>
          </div>
        ) : (
          <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {filteredResources.map((res) => (
              <article
                key={res.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 transition-colors hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-slate-600 dark:text-slate-400">
                    <span className="font-semibold text-slate-800 dark:text-slate-200">
                      {subjectLabelMap.get(res.subjectId)}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{res.kind}</span>
                    {res.highlight && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-semibold text-blue-700 dark:text-blue-400">
                          {res.highlight}
                        </span>
                      </>
                    )}
                  </div>

                  <h3 className="mt-2 font-display text-base font-bold text-slate-900 dark:text-slate-100">
                    {res.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {res.description}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-100 pt-3.5 dark:border-slate-800">
                  <span className="truncate text-xs font-medium text-slate-500 dark:text-slate-400">
                    {res.provider}
                  </span>
                  <a
                    href={res.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-semibold text-blue-700 transition-colors hover:border-blue-300 hover:bg-blue-50 dark:border-slate-700 dark:bg-slate-950 dark:text-blue-400 dark:hover:border-blue-700 dark:hover:bg-blue-950/50 whitespace-nowrap shrink-0"
                  >
                    <span>Acessar grátis</span>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
