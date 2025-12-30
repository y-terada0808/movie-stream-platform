import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[var(--border)] bg-[var(--background-secondary)]">
      <div className="container-custom py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* ブランド */}
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-4 group">
              <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-[var(--accent)] transition-transform duration-200 group-hover:scale-105">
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
              <span className="text-lg font-semibold tracking-tight text-[var(--foreground)]">
                StreamLearn
              </span>
            </Link>
            <p className="text-sm text-[var(--foreground-muted)] max-w-md leading-relaxed">
              プログラミングからデザインまで、最高品質の動画コンテンツで
              あなたのスキルアップをサポートします。
            </p>
          </div>

          {/* リンク */}
          <div>
            <h3 className="text-sm font-semibold text-[var(--foreground)] mb-4 tracking-wide uppercase">
              コンテンツ
            </h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/"
                  className="text-sm text-[var(--foreground-muted)] hover:text-[var(--foreground)] transition-colors duration-200"
                >
                  全コース
                </Link>
              </li>
            </ul>
          </div>

          {/* 連絡先 */}
          <div>
            <h3 className="text-sm font-semibold text-[var(--foreground)] mb-4 tracking-wide uppercase">
              サポート
            </h3>
            <ul className="space-y-3">
              <li>
                <span className="text-sm text-[var(--foreground-muted)]">
                  support@streamlearn.jp
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* 下部 */}
        <div className="mt-12 pt-8 border-t border-[var(--border)]">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-sm text-[var(--foreground-muted)]">
              &copy; {currentYear} StreamLearn. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <span className="text-xs text-[var(--foreground-muted)]">
                Made with passion for learning
              </span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
