import Image from 'next/image';
import Link from 'next/link';
import { Course, getCourseStats } from '@/lib/data/types';
import { formatDuration } from '@/lib/utils/format';
import Card from '@/components/ui/Card';

interface CourseCardProps {
  course: Course;
}

export default function CourseCard({ course }: CourseCardProps) {
  const stats = getCourseStats(course);

  return (
    <Card href={`/courses/${course.id}`} className="h-full flex flex-col">
      <div className="relative w-full h-48 bg-gray-200" aria-hidden="true">
        <Image
          src={course.thumbnail}
          alt={`${course.title}のサムネイル`}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>
      <div className="p-4 flex-1 flex flex-col">
        <h3 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
          {course.title}
        </h3>
        <p className="text-sm text-gray-600 mb-3 line-clamp-2 flex-1">
          {course.description}
        </p>
        <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
          <span>{course.instructor}</span>
          <span>{formatDuration(course.totalDuration)}</span>
        </div>
        <div className="flex items-center gap-4 text-xs text-gray-500">
          <span>{stats.totalSections}セクション</span>
          <span>{stats.totalVideos}動画</span>
        </div>
      </div>
    </Card>
  );
}

