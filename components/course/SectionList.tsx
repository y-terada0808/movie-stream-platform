'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Course } from '@/lib/data/types';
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

  // 進捗計算
  const totalVideos = course.sections.reduce((acc, s) => acc + s.videos.length, 0);
  const watchedCount = watchedVideos.size;
  const progressPercent = totalVideos > 0 ? Math.round((watchedCount / totalVideos) * 100) : 0;

  return (
    <div className="bg-[var(--background-secondary)] border border-[var(--border)] rounded-xl overflow-hidden">
      {/* ヘッダー */}
      <div className="p-4 border-b border-[var(--border)] bg-[var(--background-tertiary)]">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-semibold text-[var(--foreground)] flex items-center gap-2">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="text-[var(--accent)]">
              <rect x="3" y="4" width="18" height="16" rx="2" stroke="currentColor" strokeWidth="2" fill="none" />
              <path d="M3 10H21" stroke="currentColor" strokeWidth="2" />
            </svg>
            コース内容
          </h3>
          <span className="text-xs text-[var(--foreground-muted)]">
            {watchedCount}/{totalVideos} 完了
          </span>
        </div>
        
        {/* ミニプログレスバー */}
        <div className="relative w-full h-1.5 bg-[var(--background)] rounded-full overflow-hidden">
          <div
            className="absolute top-0 left-0 h-full bg-[var(--accent)] rounded-full transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* セクションリスト */}
      <div className="divide-y divide-[var(--border)] max-h-[calc(100vh-280px)] overflow-y-auto">
        {course.sections.map((section) => {
          const isExpanded = expandedSections.has(section.id);
          const isCurrentSection = section.id === currentSectionId;
          const sectionWatched = section.videos.filter(v => watchedVideos.has(v.id)).length;

          return (
            <div key={section.id}>
              <button
                onClick={() => toggleSection(section.id)}
                aria-expanded={isExpanded}
                aria-controls={`section-${section.id}`}
                className={`
                  w-full px-4 py-3 text-left transition-colors duration-200 
                  flex items-center justify-between
                  hover:bg-[var(--background-tertiary)]
                  focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] focus-visible:ring-inset
                  ${isCurrentSection ? 'bg-[var(--accent)] bg-opacity-5 border-l-2 border-l-[var(--accent)]' : ''}
                `}
              >
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="flex items-center justify-center w-6 h-6 rounded-md bg-[var(--background-tertiary)] text-[var(--foreground-muted)] text-xs font-medium">
                      {section.order}
                    </span>
                    <span className="font-medium text-sm text-[var(--foreground)] truncate">
                      {section.title}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 mt-1 ml-8">
                    <span className="text-xs text-[var(--foreground-muted)]">
                      {sectionWatched}/{section.videos.length} 動画
                    </span>
                  </div>
                </div>
                <svg
                  className={`
                    w-4 h-4 text-[var(--foreground-muted)] transition-transform duration-200 flex-shrink-0
                    ${isExpanded ? 'rotate-90' : ''}
                  `}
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

              {/* 動画リスト */}
              {isExpanded && (
                <div 
                  id={`section-${section.id}`} 
                  className="bg-[var(--background)] border-t border-[var(--border)]"
                  role="list"
                >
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
                        className={`
                          flex items-center gap-3 px-4 py-3 text-sm transition-all duration-200
                          border-l-2
                          ${isCurrentVideo 
                            ? 'bg-[var(--accent)] bg-opacity-10 border-l-[var(--accent)] text-[var(--foreground)]' 
                            : isWatched
                              ? 'border-l-transparent text-[var(--foreground-muted)] hover:bg-[var(--background-secondary)]'
                              : 'border-l-transparent text-[var(--foreground-secondary)] hover:bg-[var(--background-secondary)] hover:text-[var(--foreground)]'
                          }
                        `}
                      >
                        {/* ステータスアイコン */}
                        <span className="flex-shrink-0 w-6 h-6 flex items-center justify-center">
                          {isCurrentVideo ? (
                            <span className="w-3 h-3 rounded-full bg-[var(--accent)] animate-pulse" />
                          ) : isWatched ? (
                            <svg
                              className="w-5 h-5 text-[var(--success)]"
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
                            <span className="w-3 h-3 rounded-full border-2 border-[var(--border-light)]" />
                          )}
                        </span>

                        {/* 動画タイトル */}
                        <span className="flex-1 truncate">
                          {video.title}
                        </span>

                        {/* 時間 */}
                        <span className="flex-shrink-0 text-xs text-[var(--foreground-muted)] tabular-nums">
                          {formatDuration(video.duration)}
                        </span>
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
