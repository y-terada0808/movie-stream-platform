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
    title: `${course.title} | 動画配信プラットフォーム`,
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
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6">
        <Link
          href="/"
          className="text-blue-600 hover:text-blue-700 text-sm mb-4 inline-block"
        >
          ← コース一覧に戻る
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* メインコンテンツ */}
        <div className="lg:col-span-2">
          <div className="relative w-full h-64 md:h-96 bg-gray-200 rounded-lg overflow-hidden mb-6">
            <Image
              src={course.thumbnail}
              alt={course.title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 66vw"
            />
          </div>

          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            {course.title}
          </h1>

          <div className="prose max-w-none mb-8">
            <p className="text-gray-700 leading-relaxed">
              {course.description}
            </p>
          </div>

          <div className="border-t pt-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              カリキュラム
            </h2>
            <div className="space-y-4">
              {course.sections.map((section) => (
                <div
                  key={section.id}
                  className="border rounded-lg p-4 hover:bg-gray-50 transition-colors"
                >
                  <h3 className="font-semibold text-gray-900 mb-2">
                    {section.order}. {section.title}
                  </h3>
                  <ul className="space-y-2 ml-4">
                    {section.videos.map((video) => (
                      <li
                        key={video.id}
                        className="text-sm text-gray-600 flex items-center"
                      >
                        <span className="mr-2">▶</span>
                        <span>
                          {video.order}. {video.title} (
                          {formatDuration(video.duration)})
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* サイドバー */}
        <div className="lg:col-span-1">
          <div className="sticky top-20 bg-white border rounded-lg p-6 shadow-sm">
            <CourseProgress courseId={course.id} totalVideos={stats.totalVideos} />
            
            <div className="mb-6">
              <div className="text-2xl font-bold text-gray-900 mb-2">
                {formatDuration(course.totalDuration)}
              </div>
              <div className="text-sm text-gray-600 space-y-1">
                <div>{stats.totalSections}セクション</div>
                <div>{stats.totalVideos}動画</div>
              </div>
            </div>

            <div className="mb-6">
              <div className="text-sm text-gray-600 mb-1">講師</div>
              <div className="font-medium text-gray-900">
                {course.instructor}
              </div>
            </div>

            <Button
              href={`/courses/${course.id}/watch`}
              variant="primary"
              size="lg"
              className="w-full"
            >
              コースを見る
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

