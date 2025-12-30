import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getCourseById } from '@/lib/data/courses';
import { getCourseStats } from '@/lib/data/types';
import { formatDuration } from '@/lib/utils/format';
import Button from '@/components/ui/Button';
import CourseProgress from '@/components/course/CourseProgress';
import Image from 'next/image';
import Link from 'next/link';

interface CourseDetailPageProps {
  params: Promise<{ courseId: string }>;
}

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: CourseDetailPageProps): Promise<Metadata> {
  const { courseId } = await params;
  const course = getCourseById(courseId);

  if (!course) {
    return {
      title: 'コースが見つかりません',
    };
  }

  return {
    title: `${course.title} | StreamLearn`,
    description: course.description,
    openGraph: {
      title: course.title,
      description: course.description,
      images: [course.thumbnail],
    },
  };
}

export default async function CourseDetailPage({
  params,
}: CourseDetailPageProps) {
  const { courseId } = await params;
  const course = getCourseById(courseId);

  if (!course) {
    notFound();
  }

  const stats = getCourseStats(course);

  return (
    <div className="min-h-screen">
      {/* ヒーローセクション */}
      <section className="relative bg-[var(--background-secondary)] border-b border-[var(--border)]">
        {/* 背景装飾 */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
          <div className="absolute top-0 right-1/4 w-96 h-96 bg-[var(--accent)] opacity-[0.03] rounded-full blur-3xl" />
        </div>

        <div className="container-custom relative py-8 lg:py-12">
          {/* パンくずリスト */}
          <nav className="mb-6 animate-fade-in" aria-label="パンくずリスト">
            <ol className="flex items-center gap-2 text-sm">
              <li>
                <Link
                  href="/"
                  className="text-[var(--foreground-muted)] hover:text-[var(--foreground)] transition-colors duration-200"
                >
                  ホーム
                </Link>
              </li>
              <li className="text-[var(--foreground-muted)]">/</li>
              <li className="text-[var(--foreground)] font-medium truncate max-w-[200px] sm:max-w-none">
                {course.title}
              </li>
            </ol>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
            {/* メインコンテンツ */}
            <div className="lg:col-span-3 animate-fade-in stagger-1">
              {/* サムネイル */}
              <div className="relative w-full aspect-video bg-[var(--background-tertiary)] rounded-xl overflow-hidden mb-6 shadow-[var(--shadow-lg)]">
                <Image
                  src={course.thumbnail}
                  alt={course.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 60vw"
                  priority
                />
                {/* 再生オーバーレイ */}
                <Link
                  href={`/courses/${course.id}/watch`}
                  className="absolute inset-0 flex items-center justify-center bg-[var(--background)] bg-opacity-0 hover:bg-opacity-30 transition-all duration-300 group"
                >
                  <div className="w-20 h-20 rounded-full bg-[var(--accent)] flex items-center justify-center shadow-[var(--shadow-xl)] transform scale-90 group-hover:scale-100 transition-transform duration-300">
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" className="text-[var(--background)] ml-1">
                      <path d="M5 3L19 12L5 21V3Z" fill="currentColor" />
                    </svg>
                  </div>
                </Link>
              </div>

              {/* タイトル */}
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[var(--foreground)] mb-4 leading-tight">
                {course.title}
              </h1>

              {/* メタ情報 */}
              <div className="flex flex-wrap items-center gap-4 mb-6">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-[var(--background-tertiary)] flex items-center justify-center">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="text-[var(--foreground-muted)]">
                      <circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="2" fill="none" />
                      <path d="M4 20C4 16.6863 7.58172 14 12 14C16.4183 14 20 16.6863 20 20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none" />
                    </svg>
                  </div>
                  <span className="text-sm text-[var(--foreground-secondary)]">{course.instructor}</span>
                </div>
              </div>

              {/* 説明 */}
              <div className="prose prose-invert max-w-none mb-8">
                <p className="text-[var(--foreground-secondary)] leading-relaxed text-base">
                  {course.description}
                </p>
              </div>
            </div>

            {/* サイドバー */}
            <div className="lg:col-span-2 animate-fade-in stagger-2">
              <div className="sticky top-20 bg-[var(--background-tertiary)] border border-[var(--border)] rounded-xl p-6 shadow-[var(--shadow-md)]">
                {/* 進捗 */}
                <CourseProgress courseId={course.id} totalVideos={stats.totalVideos} />

                {/* 統計情報 */}
                <div className="grid grid-cols-3 gap-4 mb-6">
                  <div className="text-center p-4 bg-[var(--background-secondary)] rounded-lg">
                    <div className="text-2xl font-bold text-[var(--foreground)] mb-1">
                      {stats.totalSections}
                    </div>
                    <div className="text-xs text-[var(--foreground-muted)]">セクション</div>
                  </div>
                  <div className="text-center p-4 bg-[var(--background-secondary)] rounded-lg">
                    <div className="text-2xl font-bold text-[var(--foreground)] mb-1">
                      {stats.totalVideos}
                    </div>
                    <div className="text-xs text-[var(--foreground-muted)]">動画数</div>
                  </div>
                  <div className="text-center p-4 bg-[var(--background-secondary)] rounded-lg">
                    <div className="text-2xl font-bold text-[var(--foreground)] mb-1">
                      {formatDuration(course.totalDuration)}
                    </div>
                    <div className="text-xs text-[var(--foreground-muted)]">合計時間</div>
                  </div>
                </div>

                {/* 講師情報 */}
                <div className="flex items-center gap-3 p-4 bg-[var(--background-secondary)] rounded-lg mb-6">
                  <div className="w-12 h-12 rounded-full bg-[var(--accent)] bg-opacity-20 flex items-center justify-center">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-[var(--accent)]">
                      <circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="2" fill="none" />
                      <path d="M4 20C4 16.6863 7.58172 14 12 14C16.4183 14 20 16.6863 20 20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-xs text-[var(--foreground-muted)] mb-0.5">講師</div>
                    <div className="font-medium text-[var(--foreground)]">{course.instructor}</div>
                  </div>
                </div>

                {/* CTAボタン */}
                <Button
                  href={`/courses/${course.id}/watch`}
                  variant="primary"
                  size="lg"
                  fullWidth
                  icon={
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="text-current">
                      <path d="M5 3L19 12L5 21V3Z" fill="currentColor" />
                    </svg>
                  }
                >
                  コースを視聴する
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* カリキュラムセクション */}
      <section className="py-12 lg:py-16">
        <div className="container-custom">
          <h2 className="text-2xl font-bold text-[var(--foreground)] mb-8 flex items-center gap-3">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-[var(--accent)]">
              <rect x="3" y="4" width="18" height="16" rx="2" stroke="currentColor" strokeWidth="2" fill="none" />
              <path d="M3 10H21" stroke="currentColor" strokeWidth="2" />
              <path d="M9 4V10" stroke="currentColor" strokeWidth="2" />
            </svg>
            カリキュラム
          </h2>

          <div className="space-y-4">
            {course.sections.map((section, index) => (
              <div
                key={section.id}
                className="bg-[var(--background-secondary)] border border-[var(--border)] rounded-xl overflow-hidden hover:border-[var(--border-hover)] transition-colors duration-200 animate-fade-in"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                {/* セクションヘッダー */}
                <div className="px-6 py-4 border-b border-[var(--border)] bg-[var(--background-tertiary)]">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-[var(--accent)] bg-opacity-20 text-[var(--accent)] text-sm font-semibold">
                        {section.order}
                      </span>
                      <h3 className="font-semibold text-[var(--foreground)]">
                        {section.title}
                      </h3>
                    </div>
                    <span className="text-xs text-[var(--foreground-muted)] bg-[var(--background-secondary)] px-3 py-1 rounded-full">
                      {section.videos.length}動画
                    </span>
                  </div>
                </div>

                {/* 動画リスト */}
                <ul className="divide-y divide-[var(--border)]">
                  {section.videos.map((video) => (
                    <li key={video.id}>
                      <Link
                        href={`/courses/${course.id}/watch/${section.id}/${video.id}`}
                        className="flex items-center gap-4 px-6 py-4 hover:bg-[var(--background-tertiary)] transition-colors duration-200 group"
                      >
                        {/* 再生アイコン */}
                        <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[var(--background-tertiary)] group-hover:bg-[var(--accent)] group-hover:bg-opacity-20 flex items-center justify-center transition-colors duration-200">
                          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="text-[var(--foreground-muted)] group-hover:text-[var(--accent)] transition-colors duration-200 ml-0.5">
                            <path d="M5 3L19 12L5 21V3Z" fill="currentColor" />
                          </svg>
                        </div>

                        {/* 動画情報 */}
                        <div className="flex-1 min-w-0">
                          <div className="text-sm text-[var(--foreground-secondary)] group-hover:text-[var(--foreground)] transition-colors duration-200">
                            {video.order}. {video.title}
                          </div>
                        </div>

                        {/* 時間 */}
                        <span className="flex-shrink-0 text-xs text-[var(--foreground-muted)] tabular-nums">
                          {formatDuration(video.duration)}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
