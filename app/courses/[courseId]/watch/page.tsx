import { notFound, redirect } from 'next/navigation';
import { getCourseById } from '@/lib/data/courses';
import { getAllVideos } from '@/lib/data/types';

interface CourseWatchPageProps {
  params: Promise<{ courseId: string }>;
}

export const dynamic = 'force-dynamic';

export default async function CourseWatchPage({
  params,
}: CourseWatchPageProps) {
  const { courseId } = await params;
  const course = getCourseById(courseId);

  if (!course) {
    notFound();
  }

  // 最初の動画にリダイレクト
  const allVideos = getAllVideos(course);
  if (allVideos.length > 0) {
    const firstVideo = allVideos[0];
    const firstSection = course.sections.find((s) =>
      s.videos.some((v) => v.id === firstVideo.id)
    );

    if (firstSection) {
      redirect(
        `/courses/${courseId}/watch/${firstSection.id}/${firstVideo.id}`
      );
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--background)]">
      <div className="text-center max-w-md mx-auto px-4">
        <div className="w-16 h-16 rounded-full bg-[var(--background-secondary)] border border-[var(--border)] flex items-center justify-center mx-auto mb-4">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-[var(--foreground-muted)]">
            <path d="M19 3H5C3.89543 3 3 3.89543 3 5V19C3 20.1046 3.89543 21 5 21H19C20.1046 21 21 20.1046 21 19V5C21 3.89543 20.1046 3 19 3Z" stroke="currentColor" strokeWidth="2" fill="none" />
            <path d="M10 9L15 12L10 15V9Z" stroke="currentColor" strokeWidth="2" fill="none" strokeLinejoin="round" />
          </svg>
        </div>
        <p className="text-[var(--foreground-muted)]">動画が見つかりませんでした</p>
      </div>
    </div>
  );
}
