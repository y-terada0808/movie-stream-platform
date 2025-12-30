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
    title: `${video.title} | ${course.title}`,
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
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6">
        <Link
          href={`/courses/${courseId}`}
          className="text-blue-600 hover:text-blue-700 text-sm mb-4 inline-block"
        >
          ← コース詳細に戻る
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* メインコンテンツ: 動画プレイヤー */}
        <div className="lg:col-span-2">
          <div className="mb-4">
            <h1 className="text-2xl font-bold text-gray-900 mb-2">
              {course.title}
            </h1>
            <h2 className="text-xl font-semibold text-gray-700">
              {video.title}
            </h2>
          </div>

          <VideoPlayer
            videoId={video.youtubeVideoId}
            course={course}
            currentVideoId={videoId}
            currentSectionId={sectionId}
          />
        </div>

        {/* サイドバー: セクション一覧 */}
        <div className="lg:col-span-1">
          <SectionList
            course={course}
            currentVideoId={videoId}
            currentSectionId={sectionId}
          />
        </div>
      </div>
    </div>
  );
}

