import Link from 'next/link';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 w-full glass border-b border-[var(--border)]">
      <div className="container-custom flex h-16 items-center justify-between">
        {/* ロゴ */}
        <Link
          href="/"
          className="flex items-center gap-3 group"
          aria-label="ホームに戻る"
        >
          {/* ロゴアイコン */}
          <div className="relative flex items-center justify-center w-9 h-9 rounded-lg bg-[var(--accent)] transition-transform duration-200 group-hover:scale-105">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              className="text-[var(--background)]"
            >
              <path
                d="M5 3L19 12L5 21V3Z"
                fill="currentColor"
              />
            </svg>
          </div>
          {/* ロゴテキスト */}
          <span className="text-lg font-semibold tracking-tight text-[var(--foreground)] hidden sm:block">
            StreamLearn
          </span>
        </Link>

        {/* ナビゲーション */}
        <nav aria-label="メインナビゲーション" className="flex items-center gap-2">
          <Link
            href="/"
            className="px-4 py-2 text-sm font-medium text-[var(--foreground-secondary)] hover:text-[var(--foreground)] rounded-lg hover:bg-[var(--background-tertiary)] transition-all duration-200"
          >
            コース一覧
          </Link>
        </nav>
      </div>
    </header>
  );
}
