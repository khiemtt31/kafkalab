import Link from "next/link";

/**
 * Minimal top header bar inspired by Antigravity's clean light shell.
 */
export function HeaderBar() {
  return (
    <header className="sticky top-0 z-20 w-full border-b border-black/[0.06] bg-white/75 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-6">
        <Link
          href="/"
          className="inline-flex items-center gap-2.5 text-sm font-medium tracking-tight text-neutral-950 transition-opacity hover:opacity-75"
        >
          <span
            aria-hidden="true"
            className="flex h-6 w-6 items-center justify-center rounded-md bg-neutral-950 text-white"
          >
            <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none">
              <circle cx="7" cy="12" r="2" fill="currentColor" />
              <circle cx="17" cy="7.5" r="2" fill="#60a5fa" />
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

        <span className="rounded-full border border-black/[0.08] bg-neutral-50/90 px-3 py-1 text-xs font-medium text-neutral-600">
          Flowfield
        </span>
      </div>
    </header>
  );
}
