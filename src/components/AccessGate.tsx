import { FormEvent, useState } from 'react';
import { Eye, EyeOff, Lock, Moon, Sun } from 'lucide-react';
import { MushroomEmblem } from './BotanicalIcons';

// SHA-256 digest of the group access code (verified client-side in sessionStorage)
const EXPECTED_CODE_HASH = 'eecc8afcd5689968207960ada97940d15f91b86756aef865e61617a3887f5b9d';

async function sha256Hex(value: string): Promise<string> {
  const bytes = new TextEncoder().encode(value);
  const digest = await crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

interface AccessGateProps {
  isDark: boolean;
  onToggleDark: () => void;
  onUnlock: () => void;
}

export function AccessGate({ isDark, onToggleDark, onUnlock }: AccessGateProps) {
  const [code, setCode] = useState('');
  const [showCode, setShowCode] = useState(false);
  const [error, setError] = useState('');
  const [checking, setChecking] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const candidate = code.trim();
    if (!candidate) {
      setError('Introduceți codul de acces al grupei.');
      return;
    }

    setChecking(true);
    setError('');
    try {
      const hash = await sha256Hex(candidate);
      if (hash === EXPECTED_CODE_HASH) {
        onUnlock();
      } else {
        setError('Cod incorect. Verificați codul primit pentru grupa dvs.');
      }
    } catch {
      setError('Verificarea nu a putut fi efectuată. Reîncercați.');
    } finally {
      setChecking(false);
    }
  };

  return (
    <div className="min-h-screen paper-canvas protected-content text-[var(--ink)] flex flex-col">
      <header className="flex justify-end p-4 sm:p-5">
        <button
          type="button"
          role="switch"
          aria-checked={isDark}
          onClick={onToggleDark}
          aria-label={isDark ? 'Comută la modul luminos' : 'Comută la modul nocturn'}
          title={isDark ? 'Mod luminos' : 'Mod nocturn'}
          className="relative inline-flex h-8 w-14 items-center rounded-full border border-[var(--rule)] bg-[var(--surface)] px-1 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
        >
          <Sun className="w-3.5 h-3.5 text-[#8c661c] ml-0.5 shrink-0" aria-hidden="true" />
          <Moon className="w-3.5 h-3.5 text-[var(--ink-muted)] ml-auto mr-0.5 shrink-0" aria-hidden="true" />
          <span
            className={`absolute top-0.5 h-6.5 w-6.5 rounded-full border border-[var(--rule)] bg-[#fdfbf7] shadow-sm transition-transform duration-200 flex items-center justify-center ${
              isDark ? 'translate-x-6' : 'translate-x-0'
            }`}
            aria-hidden="true"
          >
            {isDark ? (
              <Moon className="w-3.5 h-3.5 text-[#1f2937]" />
            ) : (
              <Sun className="w-3.5 h-3.5 text-[#b45309]" />
            )}
          </span>
        </button>
      </header>

      <main className="flex-1 flex items-center justify-center px-4 pb-12">
        <section className="w-full max-w-md rounded-xl border border-[var(--rule)] bg-[var(--surface-elevated)]/95 px-7 py-9 sm:px-9 sm:py-10 text-center">
          <div className="flex items-center justify-center gap-2.5 text-[var(--accent)]">
            <MushroomEmblem className="w-5 h-5 shrink-0" />
            <Lock className="w-4 h-4 shrink-0" aria-hidden="true" />
            <MushroomEmblem className="w-5 h-5 shrink-0" />
          </div>

          <h1 className="mt-4 font-calligraphy text-[clamp(2rem,5vw,2.75rem)] leading-[1.15] text-[var(--accent)]">
            Riga Crypto și lapona Enigel
          </h1>
          <p className="mt-1 unified-text font-semibold text-[var(--ink)]">
            de Ion Barbu
          </p>

          <p className="mt-5 unified-text text-[var(--ink-muted)]">
            Introduceți codul de acces al grupei pentru a deschide lecția.
          </p>

          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            <div className="relative">
              <label htmlFor="group-access-code" className="sr-only">
                Cod de acces
              </label>
              <input
                id="group-access-code"
                type={showCode ? 'text' : 'password'}
                value={code}
                onChange={(e) => {
                  setCode(e.target.value);
                  if (error) setError('');
                }}
                autoComplete="off"
                placeholder="Cod de acces"
                className="w-full rounded-lg border border-[var(--rule)] bg-[var(--canvas)] px-4 py-3 pr-11 unified-text text-center text-[var(--ink)] placeholder:text-[var(--ink-muted)]/75 focus:border-[var(--accent)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]/30"
              />
              <button
                type="button"
                onClick={() => setShowCode((s) => !s)}
                aria-label={showCode ? 'Ascunde codul' : 'Afișează codul'}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 inline-flex h-8 w-8 items-center justify-center rounded text-[var(--ink-muted)] hover:text-[var(--accent)] transition-colors cursor-pointer"
              >
                {showCode ? (
                  <EyeOff className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <Eye className="w-4 h-4" aria-hidden="true" />
                )}
              </button>
            </div>

            {error && (
              <p role="alert" className="unified-text text-[var(--accent)]">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={checking}
              className="w-full min-h-11 rounded-md border border-[var(--accent)] bg-[var(--accent)] px-6 py-2.5 unified-text font-semibold text-center text-[#fdfbf7] dark:text-[#141619] hover:opacity-92 disabled:opacity-60 transition-opacity cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
            >
              {checking ? 'Se verifică...' : 'Intră în lecție'}
            </button>
          </form>

          <p className="mt-7 pt-4 border-t border-[var(--rule)] unified-text text-[var(--ink-muted)]/85">
            Material educațional cu acces rezervat grupei · Redistribuirea neautorizată este interzisă.
          </p>
        </section>
      </main>
    </div>
  );
}
