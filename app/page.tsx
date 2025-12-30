import { Metadata } from 'next';
import { getAllCourses } from '@/lib/data/courses';
import CourseCard from '@/components/course/CourseCard';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'StreamLearn | プロフェッショナルな動画学習プラットフォーム',
  description: 'Next.js、React、TypeScriptなど、実践的なプログラミングコースを提供。プロフェッショナルな講師による高品質な動画コンテンツで、あなたのスキルアップをサポートします。',
};

export default async function HomePage() {
  const courses = getAllCourses();

  return (
    <main className="min-h-screen">
      {/* ヒーローセクション */}
      <section className="relative py-20 sm:py-28 bg-[var(--background-secondary)] border-b border-[var(--border)]">
        {/* 装飾的なパターン */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-[var(--accent)] opacity-[0.03] rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-[var(--accent-secondary)] opacity-[0.03] rounded-full blur-3xl" />
        </div>

        <div className="container-custom relative">
          <div className="max-w-3xl mx-auto text-center">
            {/* バッジ */}
            <div className="inline-flex items-center gap-2 px-4 py-2 mb-6 rounded-full bg-[var(--background-tertiary)] border border-[var(--border)] animate-fade-in">
              <span className="w-2 h-2 rounded-full bg-[var(--accent)] animate-pulse" />
              <span className="text-xs font-medium text-[var(--foreground-secondary)] tracking-wide">
                完全無料で学べる
              </span>
            </div>

            {/* メインタイトル */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[var(--foreground)] mb-6 tracking-tight leading-[1.1] animate-fade-in stagger-1">
              実践的なスキルを
              <br />
              <span className="text-[var(--accent)]">動画で学ぶ</span>
            </h1>

            {/* サブタイトル */}
            <p className="text-lg sm:text-xl text-[var(--foreground-secondary)] mb-10 max-w-2xl mx-auto leading-relaxed animate-fade-in stagger-2">
              プロフェッショナルな講師による高品質な動画コンテンツで、
              プログラミングスキルを次のレベルへ
            </p>

            {/* 統計 */}
            <div className="flex flex-wrap justify-center gap-8 sm:gap-12 animate-fade-in stagger-3">
              <div className="text-center">
                <div className="text-3xl sm:text-4xl font-bold text-[var(--foreground)] mb-1">
                  {courses.length}
                </div>
                <div className="text-sm text-[var(--foreground-muted)]">
                  コース数
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl sm:text-4xl font-bold text-[var(--foreground)] mb-1">
                  {courses.reduce((acc, course) => acc + course.sections.length, 0)}
                </div>
                <div className="text-sm text-[var(--foreground-muted)]">
                  セクション数
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl sm:text-4xl font-bold text-[var(--foreground)] mb-1">
                  {courses.reduce((acc, course) => 
                    acc + course.sections.reduce((a, s) => a + s.videos.length, 0), 0
                  )}
                </div>
                <div className="text-sm text-[var(--foreground-muted)]">
                  動画数
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* コース一覧セクション */}
      <section className="py-16 sm:py-20">
        <div className="container-custom">
          {/* セクションヘッダー */}
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-[var(--foreground)] mb-2">
                人気のコース
              </h2>
              <p className="text-[var(--foreground-muted)]">
                今すぐ学習を始めましょう
              </p>
            </div>
            <div className="flex items-center gap-2 text-sm text-[var(--foreground-secondary)]">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="text-[var(--accent)]">
                <path d="M12 2L14.5 9H22L16 14L18.5 21L12 17L5.5 21L8 14L2 9H9.5L12 2Z" fill="currentColor" />
              </svg>
              <span>全{courses.length}コース</span>
            </div>
          </div>

          {/* コースグリッド */}
          {courses.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-center" role="status">
              <div className="w-16 h-16 rounded-full bg-[var(--background-tertiary)] flex items-center justify-center mb-4">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-[var(--foreground-muted)]">
                  <path d="M19 3H5C3.89543 3 3 3.89543 3 5V19C3 20.1046 3.89543 21 5 21H19C20.1046 21 21 20.1046 21 19V5C21 3.89543 20.1046 3 19 3Z" stroke="currentColor" strokeWidth="2" fill="none" />
                  <path d="M10 9L15 12L10 15V9Z" stroke="currentColor" strokeWidth="2" fill="none" strokeLinejoin="round" />
                </svg>
              </div>
              <p className="text-[var(--foreground-muted)] mb-2">コースがありません</p>
              <p className="text-sm text-[var(--foreground-muted)]">近日公開予定</p>
            </div>
          ) : (
            <div 
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
              role="list"
              aria-label="コース一覧"
            >
              {courses.map((course, index) => (
                <div key={course.id} role="listitem">
                  <CourseCard course={course} index={index} />
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA セクション */}
      <section className="py-16 sm:py-20 bg-[var(--background-secondary)] border-t border-[var(--border)]">
        <div className="container-custom">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-2xl sm:text-3xl font-bold text-[var(--foreground)] mb-4">
              学習を始める準備はできましたか？
            </h2>
            <p className="text-[var(--foreground-secondary)] mb-8">
              今すぐ無料でコースを視聴して、新しいスキルを身につけましょう
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="/"
                className="inline-flex items-center justify-center px-6 py-3 text-sm font-medium bg-[var(--accent)] text-[var(--background)] rounded-xl hover:bg-[var(--accent-hover)] transition-colors duration-200 shadow-[0_2px_8px_rgba(16,185,129,0.25)] hover:shadow-[0_4px_16px_rgba(16,185,129,0.35)]"
              >
                コースを見る
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
