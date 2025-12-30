'use client';

import { useEffect, useState } from 'react';
import { getCourseProgress } from '@/lib/utils/progress';

interface CourseProgressProps {
  courseId: string;
  totalVideos: number;
}

export default function CourseProgress({
  courseId,
  totalVideos,
}: CourseProgressProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    setProgress(getCourseProgress(courseId, totalVideos));
  }, [courseId, totalVideos]);

  if (progress === 0) {
    return null;
  }

  return (
    <div className="mb-6 p-4 bg-[var(--background-secondary)] rounded-lg border border-[var(--border)]">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="text-[var(--accent)]">
            <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2" fill="none" />
            <path d="M12 6V12L16 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="text-sm font-medium text-[var(--foreground)]">学習進捗</span>
        </div>
        <span className="text-sm font-semibold text-[var(--accent)]">{progress}%</span>
      </div>
      
      {/* プログレスバー */}
      <div className="relative w-full h-2 bg-[var(--background-tertiary)] rounded-full overflow-hidden">
        <div
          className="absolute top-0 left-0 h-full bg-[var(--accent)] rounded-full transition-all duration-500 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
      
      {/* 完了メッセージ */}
      {progress === 100 && (
        <div className="mt-3 flex items-center gap-2 text-sm text-[var(--success)]">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
            <path d="M5 13L9 17L19 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span>コース完了！おめでとうございます</span>
        </div>
      )}
    </div>
  );
}
