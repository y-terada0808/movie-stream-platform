import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import { getCourseById } from '@/lib/data/courses';
import { findVideoById, findSectionByVideoId } from '@/lib/data/types';
import Link from 'next/link';
import VideoPlayer from '@/components/course/VideoPlayer';
import SectionList from '@/components/course/SectionList';

interface VideoWatchPageProps {
  params: Promise<{
    courseId: string;
    sectionId: string;
    videoId: string;
  }>;
}

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: VideoWatchPageProps): Promise<Metadata> {
  const { courseId, videoId } = await params;
  const course = getCourseById(courseId);

  if (!course) {
    return {
      title: '動画が見つかりません',
    };
  }

  const video = findVideoById(course, videoId);

  if (!video) {
    return {
      title: '動画が見つかりません',
    };
  }

  return {
    title: `${video.title} | ${course.title} | StreamLearn`,
    description: `${course.title}の動画: ${video.title}`,
  };
}

export default async function VideoWatchPage({
  params,
}: VideoWatchPageProps) {
  const { courseId, sectionId, videoId } = await params;
  const course = getCourseById(courseId);

  if (!course) {
    notFound();
  }

  const video = findVideoById(course, videoId);
  const section = findSectionByVideoId(course, videoId);

  if (!video || !section) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-[var(--background)]">
      {/* ヘッダーバー */}
      <div className="sticky top-16 z-40 bg-[var(--background-secondary)] border-b border-[var(--border)] glass">
        <div className="container-custom py-3">
          <div className="flex items-center gap-4">
            {/* 戻るボタン */}
            <Link
              href={`/courses/${courseId}`}
              className="flex items-center gap-2 text-sm text-[var(--foreground-muted)] hover:text-[var(--foreground)] transition-colors duration-200"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="text-current">
                <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span className="hidden sm:inline">コース詳細に戻る</span>
            </Link>

            {/* セパレーター */}
            <div className="h-4 w-px bg-[var(--border)]" aria-hidden="true" />

            {/* コースタイトル */}
            <div className="flex-1 min-w-0">
              <h1 className="text-sm font-medium text-[var(--foreground)] truncate">
                {course.title}
              </h1>
            </div>
          </div>
        </div>
      </div>

      {/* メインコンテンツ */}
      <div className="container-custom py-6 lg:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          {/* 動画エリア */}
          <div className="lg:col-span-2 space-y-4">
            {/* 動画プレイヤー */}
            <div className="animate-fade-in">
              <VideoPlayer
                videoId={video.youtubeVideoId}
                course={course}
                currentVideoId={videoId}
                currentSectionId={sectionId}
              />
            </div>

            {/* 動画情報 */}
            <div className="bg-[var(--background-secondary)] border border-[var(--border)] rounded-xl p-5 animate-fade-in stagger-1">
              {/* 現在のセクション情報 */}
              <div className="flex items-center gap-2 mb-3">
                <span className="px-2.5 py-1 text-xs font-medium bg-[var(--accent)] bg-opacity-20 text-[var(--accent)] rounded-md">
                  セクション {section.order}
                </span>
                <span className="text-sm text-[var(--foreground-muted)]">
                  {section.title}
                </span>
              </div>

              {/* 動画タイトル */}
              <h2 className="text-xl font-semibold text-[var(--foreground)] mb-2">
                {video.title}
              </h2>

              {/* メタ情報 */}
              <div className="flex items-center gap-4 text-sm text-[var(--foreground-muted)]">
                <div className="flex items-center gap-1.5">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="text-[var(--accent)]">
                    <circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="2" fill="none" />
                    <path d="M4 20C4 16.6863 7.58172 14 12 14C16.4183 14 20 16.6863 20 20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none" />
                  </svg>
                  <span>{course.instructor}</span>
                </div>
              </div>
            </div>
          </div>

          {/* サイドバー */}
          <div className="lg:col-span-1 animate-fade-in stagger-2">
            <div className="lg:sticky lg:top-32">
              <SectionList
                course={course}
                currentVideoId={videoId}
                currentSectionId={sectionId}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
