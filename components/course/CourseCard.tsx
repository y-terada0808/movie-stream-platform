import Image from 'next/image';
import Link from 'next/link';
import { Course, getCourseStats } from '@/lib/data/types';
import { formatDuration } from '@/lib/utils/format';

interface CourseCardProps {
  course: Course;
  index?: number;
}

export default function CourseCard({ course, index = 0 }: CourseCardProps) {
  const stats = getCourseStats(course);

  return (
    <Link 
      href={`/courses/${course.id}`} 
      className={`
        group block rounded-xl overflow-hidden
        bg-[var(--background-secondary)] 
        border border-[var(--border)]
        transition-all duration-300 ease-out
        hover:border-[var(--border-hover)]
        hover:bg-[var(--background-tertiary)]
        hover:shadow-[var(--shadow-lg)]
        hover:-translate-y-1
        animate-fade-in
      `}
      style={{ animationDelay: `${index * 50}ms` }}
    >
      {/* サムネイル */}
      <div className="relative w-full aspect-video overflow-hidden bg-[var(--background-tertiary)]">
        <Image
          src={course.thumbnail}
          alt={`${course.title}のサムネイル`}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        
        {/* 再生時間バッジ */}
        <div className="absolute bottom-3 right-3 px-2.5 py-1 bg-[var(--background)] bg-opacity-90 rounded-md text-xs font-medium text-[var(--foreground)]">
          {formatDuration(course.totalDuration)}
        </div>

        {/* ホバー時のオーバーレイ */}
        <div className="absolute inset-0 bg-[var(--background)] opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
        
        {/* ホバー時の再生アイコン */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <div className="w-14 h-14 rounded-full bg-[var(--accent)] flex items-center justify-center shadow-[var(--shadow-lg)] transform scale-90 group-hover:scale-100 transition-transform duration-300">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" className="text-[var(--background)] ml-1">
              <path d="M5 3L19 12L5 21V3Z" fill="currentColor" />
            </svg>
          </div>
        </div>
      </div>

      {/* コンテンツ */}
      <div className="p-5">
        {/* タイトル */}
        <h3 className="text-base font-semibold text-[var(--foreground)] mb-2 line-clamp-2 leading-tight group-hover:text-[var(--accent)] transition-colors duration-200">
          {course.title}
        </h3>

        {/* 説明 */}
        <p className="text-sm text-[var(--foreground-muted)] mb-4 line-clamp-2 leading-relaxed">
          {course.description}
        </p>

        {/* 講師 */}
        <div className="flex items-center gap-2 mb-4">
          <div className="w-6 h-6 rounded-full bg-[var(--background-tertiary)] flex items-center justify-center">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="text-[var(--foreground-muted)]">
              <circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="2" fill="none" />
              <path d="M4 20C4 16.6863 7.58172 14 12 14C16.4183 14 20 16.6863 20 20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none" />
            </svg>
          </div>
          <span className="text-sm text-[var(--foreground-secondary)]">
            {course.instructor}
          </span>
        </div>

        {/* メタ情報 */}
        <div className="flex items-center gap-4 pt-4 border-t border-[var(--border)]">
          <div className="flex items-center gap-1.5 text-xs text-[var(--foreground-muted)]">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="text-[var(--accent)]">
              <rect x="3" y="4" width="18" height="16" rx="2" stroke="currentColor" strokeWidth="2" fill="none" />
              <path d="M3 10H21" stroke="currentColor" strokeWidth="2" />
            </svg>
            <span>{stats.totalSections}セクション</span>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-[var(--foreground-muted)]">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" className="text-[var(--accent)]">
              <polygon points="5,3 19,12 5,21" stroke="currentColor" strokeWidth="2" fill="none" />
            </svg>
            <span>{stats.totalVideos}動画</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
