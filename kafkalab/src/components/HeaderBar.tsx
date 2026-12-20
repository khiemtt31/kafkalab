import Link from "next/link";

/**
 * Minimal dark header bar with red brand typography.
 */
export function HeaderBar() {
  return (
    <header className="sticky top-0 z-20 w-full border-b border-red-500/15 bg-[#09090b]/80 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center px-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 rounded-md text-sm font-medium tracking-tight text-red-500 transition-opacity hover:opacity-80"
        >
          <span
            aria-hidden="true"
            className="flex h-6 w-6 items-center justify-center rounded-md border border-red-500/30 bg-red-950/50 text-red-500"
          >
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none">
              <circle cx="7" cy="12" r="2" fill="currentColor" />
              <circle cx="17" cy="7.5" r="2" fill="#f87171" />
              <circle cx="17" cy="16.5" r="2" fill="currentColor" />
              <path
                d="M9 11.1 15 8.4M9 12.9 15 15.6"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
              />
            </svg>
          </span>
          <span>KafkaLab</span>
        </Link>
      </div>
    </header>
  );
}
