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
    <div className="mb-6">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium text-gray-700">進捗</span>
        <span className="text-sm text-gray-600">{progress}%</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2">
        <div
          className="bg-blue-600 h-2 rounded-full transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}

