'use client';

import { useEffect } from 'react';
import Link from 'next/link';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--background)]">
      <div className="text-center max-w-md mx-auto px-4">
        {/* アイコン */}
        <div className="w-20 h-20 rounded-full bg-[var(--error)] bg-opacity-10 flex items-center justify-center mx-auto mb-6">
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" className="text-[var(--error)]">
            <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" fill="none" />
            <path d="M12 8V12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <circle cx="12" cy="16" r="1" fill="currentColor" />
          </svg>
        </div>

        {/* メッセージ */}
        <h2 className="text-xl font-semibold text-[var(--foreground)] mb-3">
          動画を読み込めませんでした
        </h2>
        <p className="text-[var(--foreground-muted)] mb-8">
          動画の読み込み中にエラーが発生しました。ネットワーク接続を確認してもう一度お試しください。
        </p>

        {/* ボタン */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={reset}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium bg-[var(--accent)] text-[var(--background)] rounded-xl hover:bg-[var(--accent-hover)] transition-colors duration-200 shadow-[0_2px_8px_rgba(16,185,129,0.25)]"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="text-current">
              <path d="M4 12C4 7.58172 7.58172 4 12 4C16.4183 4 20 7.58172 20 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              <path d="M20 12C20 16.4183 16.4183 20 12 20C7.58172 20 4 16.4183 4 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              <path d="M16 4L20 4L20 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            再試行
          </button>
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium text-[var(--foreground-secondary)] hover:text-[var(--foreground)] transition-colors duration-200"
          >
            ホームに戻る
          </Link>
        </div>
      </div>
    </div>
  );
}
