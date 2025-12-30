import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--background)]">
      <div className="text-center max-w-md mx-auto px-4">
        {/* アイコン */}
        <div className="w-20 h-20 rounded-full bg-[var(--background-secondary)] border border-[var(--border)] flex items-center justify-center mx-auto mb-6">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" className="text-[var(--foreground-muted)]">
            <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" fill="none" />
            <path d="M8 15C8.5 13.5 10 12.5 12 12.5C14 12.5 15.5 13.5 16 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <circle cx="9" cy="9" r="1" fill="currentColor" />
            <circle cx="15" cy="9" r="1" fill="currentColor" />
          </svg>
        </div>

        {/* エラーコード */}
        <h1 className="text-6xl font-bold text-[var(--foreground)] mb-2">404</h1>
        
        {/* メッセージ */}
        <h2 className="text-xl font-semibold text-[var(--foreground)] mb-3">
          ページが見つかりません
        </h2>
        <p className="text-[var(--foreground-muted)] mb-8">
          お探しのページは存在しないか、移動した可能性があります。
        </p>

        {/* ホームへ戻るボタン */}
        <Link
          href="/"
          className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium bg-[var(--accent)] text-[var(--background)] rounded-xl hover:bg-[var(--accent-hover)] transition-colors duration-200 shadow-[0_2px_8px_rgba(16,185,129,0.25)]"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="text-current">
            <path d="M3 12L12 3L21 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M5 10V19C5 20.1046 5.89543 21 7 21H17C18.1046 21 19 20.1046 19 19V10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          ホームに戻る
        </Link>
      </div>
    </div>
  );
}
