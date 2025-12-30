'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Course, Section, Video } from '@/lib/data/types';
import { formatDuration } from '@/lib/utils/format';
import { isVideoWatched } from '@/lib/utils/progress';

interface SectionListProps {
  course: Course;
  currentVideoId: string;
  currentSectionId: string;
}

export default function SectionList({
  course,
  currentVideoId,
  currentSectionId,
}: SectionListProps) {
  const [expandedSections, setExpandedSections] = useState<Set<string>>(
    new Set([currentSectionId])
  );
  const [watchedVideos, setWatchedVideos] = useState<Set<string>>(new Set());

  // 視聴済み動画の状態を取得・更新
  useEffect(() => {
    const updateWatchedVideos = () => {
      const watched = new Set<string>();
      course.sections.forEach((section) => {
        section.videos.forEach((video) => {
          if (isVideoWatched(course.id, video.id)) {
            watched.add(video.id);
          }
        });
      });
      setWatchedVideos(watched);
    };

    // 初回読み込み時とcurrentVideoId変更時に更新
    updateWatchedVideos();

    // カスタムイベントを監視（進捗が更新されたときに再読み込み）
    const handleProgressUpdate = (e: CustomEvent) => {
      if (e.detail?.courseId === course.id) {
        updateWatchedVideos();
      }
    };

    window.addEventListener(
      'course-progress-updated',
      handleProgressUpdate as EventListener
    );

    // ストレージイベントも監視（他のタブでの変更も検知）
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'course-progress') {
        updateWatchedVideos();
      }
    };

    window.addEventListener('storage', handleStorageChange);

    return () => {
      window.removeEventListener(
        'course-progress-updated',
        handleProgressUpdate as EventListener
      );
      window.removeEventListener('storage', handleStorageChange);
    };
  }, [course, currentVideoId]);

  const toggleSection = (sectionId: string) => {
    const newExpanded = new Set(expandedSections);
    if (newExpanded.has(sectionId)) {
      newExpanded.delete(sectionId);
    } else {
      newExpanded.add(sectionId);
    }
    setExpandedSections(newExpanded);
  };

  return (
    <div className="bg-white border rounded-lg shadow-sm">
      <div className="p-4 border-b">
        <h3 className="font-semibold text-gray-900">カリキュラム</h3>
        <p className="text-sm text-gray-600 mt-1">
          {course.sections.length}セクション
        </p>
      </div>

      <div className="divide-y">
        {course.sections.map((section) => {
          const isExpanded = expandedSections.has(section.id);
          const isCurrentSection = section.id === currentSectionId;

          return (
            <div key={section.id} className={isCurrentSection ? 'bg-blue-50' : ''}>
              <button
                onClick={() => toggleSection(section.id)}
                aria-expanded={isExpanded}
                aria-controls={`section-${section.id}`}
                className="w-full px-4 py-3 text-left hover:bg-gray-50 transition-colors flex items-center justify-between focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
              >
                <div className="flex-1">
                  <div className="font-medium text-gray-900">
                    {section.order}. {section.title}
                  </div>
                  <div className="text-xs text-gray-500 mt-1">
                    {section.videos.length}動画
                  </div>
                </div>
                <svg
                  className={`w-5 h-5 text-gray-500 transition-transform ${
                    isExpanded ? 'transform rotate-90' : ''
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>

              {isExpanded && (
                <div id={`section-${section.id}`} className="px-4 pb-2" role="list">
                  {section.videos.map((video) => {
                    const isCurrentVideo = video.id === currentVideoId;
                    const isWatched = watchedVideos.has(video.id);

                    return (
                      <Link
                        key={video.id}
                        href={`/courses/${course.id}/watch/${section.id}/${video.id}`}
                        role="listitem"
                        aria-current={isCurrentVideo ? 'page' : undefined}
                        aria-label={`${video.title}${isWatched ? ' (視聴済み)' : ''}`}
                        className={`block px-3 py-2 rounded text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
                          isCurrentVideo
                            ? 'bg-blue-100 text-blue-900 font-medium'
                            : isWatched
                            ? 'text-gray-600 bg-gray-50'
                            : 'text-gray-700 hover:bg-gray-50'
                        }`}
                      >
                        <div className="flex items-center">
                          <span className="mr-2 flex-shrink-0">
                            {isCurrentVideo ? (
                              '▶'
                            ) : isWatched ? (
                              <svg
                                className="w-4 h-4 text-green-600"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M5 13l4 4L19 7"
                                />
                              </svg>
                            ) : (
                              '○'
                            )}
                          </span>
                          <span className="flex-1">{video.title}</span>
                          <span className="text-xs text-gray-500 ml-2">
                            {formatDuration(video.duration)}
                          </span>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

