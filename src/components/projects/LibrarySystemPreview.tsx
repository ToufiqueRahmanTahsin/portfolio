import { useState } from 'react';
import { CornerDownLeft, Search, Terminal } from 'lucide-react';

interface BookRecord {
  id: string;
  title: string;
  author: string;
}

const INITIAL_BOOKS: BookRecord[] = [
  { id: 'BK-101', title: 'Introduction to Java Programming', author: 'Y. Daniel Liang' },
  { id: 'BK-102', title: 'Data Structures and Algorithms', author: 'Michael T. Goodrich' },
  { id: 'BK-103', title: 'Clean Code', author: 'Robert C. Martin' },
  { id: 'BK-104', title: 'Effective Java', author: 'Joshua Bloch' },
];

export function LibrarySystemPreview() {
  const [books, setBooks] = useState<BookRecord[]>(INITIAL_BOOKS);
  const [query, setQuery] = useState('');
  const [logs, setLogs] = useState<string[]>([
    '> java LibrarySearchSystem',
    `[OK] Loaded ${INITIAL_BOOKS.length} book records into ArrayList<Book>.`,
    '[HINT] Click a command below or enter a title to search.',
  ]);

  const runCommand = (rawCmd: string) => {
    const trimmed = rawCmd.trim();
    if (!trimmed) return;

    const lower = trimmed.toLowerCase();

    if (lower === 'list') {
      const lines = books.map((b) => `  [${b.id}] "${b.title}" — ${b.author}`);
      setLogs((prev) => [
        ...prev.slice(-6),
        `> LIST`,
        `Found ${books.length} stored records:`,
        ...lines,
      ]);
      return;
    }

    if (lower === 'clear') {
      setLogs(['> Terminal cleared. Ready for queries.']);
      return;
    }

    if (lower.startsWith('add ')) {
      const title = trimmed.slice(4).trim();
      if (!title) return;
      const nextId = `BK-${101 + books.length}`;
      const created: BookRecord = {
        id: nextId,
        title,
        author: 'Library Entry',
      };
      setBooks((prev) => [...prev, created]);
      setLogs((prev) => [
        ...prev.slice(-6),
        `> ADD "${title}"`,
        `[STORED] [${created.id}] "${created.title}" added to collection.`,
      ]);
      return;
    }

    const searchTerm = lower.startsWith('search ')
      ? trimmed.slice(7).trim()
      : trimmed;

    const matches = books.filter((b) =>
      b.title.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (matches.length === 0) {
      setLogs((prev) => [
        ...prev.slice(-6),
        `> SEARCH "${searchTerm}"`,
        `[0 MATCHES] No book record matched title "${searchTerm}".`,
      ]);
    } else {
      setLogs((prev) => [
        ...prev.slice(-6),
        `> SEARCH "${searchTerm}"`,
        `[${matches.length} MATCH${matches.length > 1 ? 'ES' : ''}]`,
        ...matches.map((m) => `  [${m.id}] "${m.title}" — ${m.author}`),
      ]);
    }
  };

  return (
    <div className="flex flex-col overflow-hidden rounded-2xl border border-white/12 bg-[#090b10]">
      {/* Terminal Chrome */}
      <div className="flex items-center justify-between border-b border-white/10 bg-[#0e1116] px-4 py-2.5">
        <div className="flex items-center gap-2 font-mono text-xs text-zinc-300">
          <Terminal className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
          <span>LibrarySystem.java — CLI</span>
        </div>
        <span className="font-mono text-[11px] text-zinc-500">
          ArrayList&lt;Book&gt; ({books.length})
        </span>
      </div>

      {/* Terminal Output */}
      <div
        aria-live="polite"
        className="h-48 overflow-y-auto p-4 font-mono text-xs leading-relaxed text-zinc-300 space-y-1"
      >
        {logs.map((line, i) => (
          <div
            key={i}
            className={
              line.startsWith('>')
                ? 'text-sky-300'
                : line.startsWith('[OK]') || line.startsWith('[STORED]')
                  ? 'text-emerald-300'
                  : line.startsWith('[0 MATCHES]')
                    ? 'text-amber-300'
                    : 'text-zinc-300'
            }
          >
            {line}
          </div>
        ))}
      </div>

      {/* Quick Action Presets & Search Input */}
      <div className="border-t border-white/10 bg-[#0c0f15] p-3 space-y-2.5">
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => runCommand('LIST')}
            className="min-h-[2.25rem] rounded-md border border-white/12 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-zinc-200 hover:border-sky-400/50"
          >
            LIST
          </button>
          <button
            type="button"
            onClick={() => runCommand('SEARCH Java')}
            className="min-h-[2.25rem] rounded-md border border-white/12 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-zinc-200 hover:border-sky-400/50"
          >
            SEARCH &quot;Java&quot;
          </button>
          <button
            type="button"
            onClick={() => runCommand('SEARCH Data')}
            className="min-h-[2.25rem] rounded-md border border-white/12 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-zinc-200 hover:border-sky-400/50"
          >
            SEARCH &quot;Data&quot;
          </button>
          <button
            type="button"
            onClick={() => runCommand('CLEAR')}
            className="min-h-[2.25rem] rounded-md border border-white/12 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-zinc-400 hover:text-zinc-200"
          >
            CLEAR
          </button>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            runCommand(query);
            setQuery('');
          }}
          className="flex items-center gap-2"
        >
          <label htmlFor="library-search-input" className="visually-hidden">
            Search book title or type LIST
          </label>
          <div className="relative flex-1">
            <Search
              className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-zinc-500"
              aria-hidden="true"
            />
            <input
              id="library-search-input"
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder='Search or "ADD Book"...'
              className="w-full rounded-lg border border-white/12 bg-[#07080a] py-1.5 pl-8 pr-3 font-mono text-xs text-zinc-100 placeholder:text-zinc-500 focus:border-sky-400/60 focus:outline-none"
            />
          </div>
          <button
            type="submit"
            aria-label="Run library search command"
            className="inline-flex min-h-[2.1rem] items-center gap-1 rounded-lg bg-sky-400/15 border border-sky-400/35 px-3 py-1 font-mono text-xs text-sky-200 hover:bg-sky-400/25"
          >
            <span>Run</span>
            <CornerDownLeft className="h-3 w-3" aria-hidden="true" />
          </button>
        </form>
      </div>
    </div>
  );
}
