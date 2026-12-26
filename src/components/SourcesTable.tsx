import { UI_COPY, VERIFIED_SOURCES } from '../data/content';
import { Language } from '../types';

interface SourcesTableProps {
  lang: Language;
}

export function SourcesTable({ lang }: SourcesTableProps) {
  return (
    <section
      id="sources"
      className="flex flex-col gap-6 pt-10 border-t border-[#322742]"
      aria-labelledby="sources-heading"
    >
      <div className="flex flex-col gap-1.5">
        <span className="text-xs font-bold glow-text-pink">
          {UI_COPY.sources.kicker[lang]}
        </span>
        <h2
          id="sources-heading"
          className="text-2xl sm:text-3xl font-extrabold text-[#f2eaf6] text-balance"
        >
          {UI_COPY.sources.heading[lang]}
        </h2>
        <p className="text-sm sm:text-base text-[#b8adc8] max-w-3xl">
          {UI_COPY.sources.subtitle[lang]}
        </p>
      </div>

      <div className="w-full overflow-x-auto rounded-lg border border-[#322742]">
        <table className="w-full border-collapse text-start text-sm">
          <thead>
            <tr className="bg-[#1d182d] text-[#ff6ba8] text-xs font-bold border-b border-[#645478]">
              <th className="p-3.5 text-start w-12">{UI_COPY.sources.cols.num}</th>
              <th className="p-3.5 text-start">{UI_COPY.sources.cols.title[lang]}</th>
              <th className="p-3.5 text-start whitespace-nowrap">
                {UI_COPY.sources.cols.publisher[lang]}
              </th>
              <th className="p-3.5 text-start whitespace-nowrap">
                {UI_COPY.sources.cols.type[lang]}
              </th>
              <th className="p-3.5 text-start whitespace-nowrap">
                {UI_COPY.sources.cols.year[lang]}
              </th>
            </tr>
          </thead>
          <tbody>
            {VERIFIED_SOURCES.map((row, idx) => (
              <tr
                key={row.id}
                className={`border-b border-[#322742] last:border-b-0 ${
                  idx % 2 === 0 ? 'bg-[#0d0c15]' : 'bg-[#13111e]'
                }`}
              >
                <td className="p-3.5 font-mono-tabular text-[#b8adc8]">
                  {row.id}
                </td>
                <td className="p-3.5 text-[#f2eaf6] font-medium">
                  {row.title[lang]}
                </td>
                <td className="p-3.5 text-[#d5cbe2] whitespace-nowrap">
                  {row.publisher[lang]}
                </td>
                <td className="p-3.5 text-[#00ffcc] whitespace-nowrap">
                  {row.type[lang]}
                </td>
                <td className="p-3.5 font-mono-tabular text-[#b8adc8]">
                  {row.year}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
