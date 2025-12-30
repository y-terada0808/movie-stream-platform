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
    <div className="container mx-auto px-4 py-8">
      <p>動画が見つかりませんでした</p>
    </div>
  );
}

