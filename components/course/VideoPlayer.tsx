'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Course, getNextVideo, getPreviousVideo } from '@/lib/data/types';
import { markVideoAsWatched } from '@/lib/utils/progress';
import Button from '@/components/ui/Button';

interface VideoPlayerProps {
  videoId: string;
  course: Course;
  currentVideoId: string;
  currentSectionId: string;
}

declare global {
  interface Window {
    YT: any;
    onYouTubeIframeAPIReady: () => void;
  }
}

export default function VideoPlayer({
  videoId,
  course,
  currentVideoId,
  currentSectionId,
}: VideoPlayerProps) {
  const router = useRouter();
  const playerRef = useRef<HTMLDivElement>(null);
  const playerInstanceRef = useRef<any>(null);
  const [isPlayerReady, setIsPlayerReady] = useState(false);

  useEffect(() => {
    // YouTube IFrame APIの読み込み
    if (!window.YT) {
      const tag = document.createElement('script');
      tag.src = 'https://www.youtube.com/iframe_api';
      const firstScriptTag = document.getElementsByTagName('script')[0];
      firstScriptTag.parentNode?.insertBefore(tag, firstScriptTag);

      window.onYouTubeIframeAPIReady = () => {
        if (playerRef.current && videoId) {
          playerInstanceRef.current = new window.YT.Player(
            playerRef.current,
            {
              videoId: videoId,
              playerVars: {
                autoplay: 0,
                controls: 1,
                rel: 0,
                modestbranding: 1,
              },
              events: {
                onReady: () => {
                  setIsPlayerReady(true);
                },
                onStateChange: (event: any) => {
                  // 動画が終了したら視聴済みとしてマークし、次の動画へ
                  if (event.data === window.YT.PlayerState.ENDED) {
                    markVideoAsWatched(course.id, currentVideoId, currentSectionId);
                    handleNextVideo();
                  }
                },
              },
            }
          );
        }
      };
    } else {
      // APIが既に読み込まれている場合
      if (playerRef.current && videoId) {
        // 既存のプレイヤーを破棄
        if (playerInstanceRef.current) {
          try {
            playerInstanceRef.current.destroy();
          } catch (e) {
            // エラーを無視
          }
        }

        playerInstanceRef.current = new window.YT.Player(playerRef.current, {
          videoId: videoId,
          playerVars: {
            autoplay: 0,
            controls: 1,
            rel: 0,
            modestbranding: 1,
          },
          events: {
            onReady: () => {
              setIsPlayerReady(true);
            },
            onStateChange: (event: any) => {
              if (event.data === window.YT.PlayerState.ENDED) {
                markVideoAsWatched(course.id, currentVideoId, currentSectionId);
                handleNextVideo();
              }
            },
          },
        });
      }
    }

    return () => {
      if (playerInstanceRef.current) {
        try {
          playerInstanceRef.current.destroy();
        } catch (e) {
          // エラーを無視
        }
      }
    };
  }, [videoId, currentVideoId, currentSectionId, course.id]);

  const handleNextVideo = () => {
    // 現在の動画を視聴済みとしてマーク
    markVideoAsWatched(course.id, currentVideoId, currentSectionId);
    
    const nextVideo = getNextVideo(course, currentVideoId);
    if (nextVideo) {
      const nextSection = course.sections.find((s) =>
        s.videos.some((v) => v.id === nextVideo.id)
      );
      if (nextSection) {
        router.push(
          `/courses/${course.id}/watch/${nextSection.id}/${nextVideo.id}`
        );
      }
    }
  };

  const handlePreviousVideo = () => {
    const prevVideo = getPreviousVideo(course, currentVideoId);
    if (prevVideo) {
      const prevSection = course.sections.find((s) =>
        s.videos.some((v) => v.id === prevVideo.id)
      );
      if (prevSection) {
        router.push(
          `/courses/${course.id}/watch/${prevSection.id}/${prevVideo.id}`
        );
      }
    }
  };

  const nextVideo = getNextVideo(course, currentVideoId);
  const prevVideo = getPreviousVideo(course, currentVideoId);

  return (
    <div className="space-y-4">
      {/* 動画プレイヤー */}
      <div className="relative w-full aspect-video bg-[var(--background)] rounded-xl overflow-hidden shadow-[var(--shadow-xl)] border border-[var(--border)]">
        <div
          ref={playerRef}
          className="w-full h-full"
          aria-label="YouTube動画プレイヤー"
        />
        
        {/* ローディング表示 */}
        {!isPlayerReady && (
          <div
            className="absolute inset-0 flex items-center justify-center bg-[var(--background)]"
            role="status"
            aria-live="polite"
          >
            <div className="text-center">
              {/* スピナー */}
              <div className="relative w-16 h-16 mx-auto mb-4">
                <div className="absolute inset-0 rounded-full border-4 border-[var(--border)]" />
                <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-[var(--accent)] animate-spin" />
              </div>
              <p className="text-sm text-[var(--foreground-muted)]">動画を読み込み中...</p>
            </div>
          </div>
        )}
      </div>

      {/* ナビゲーションボタン */}
      <nav 
        aria-label="動画ナビゲーション" 
        className="flex items-center justify-between gap-4 pt-2"
      >
        <div>
          {prevVideo && (
            <Button
              onClick={handlePreviousVideo}
              variant="ghost"
              size="md"
              aria-label="前の動画に移動"
              icon={
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="text-current">
                  <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              }
            >
              前の動画
            </Button>
          )}
        </div>

        <div>
          {nextVideo && (
            <Button
              onClick={handleNextVideo}
              variant="primary"
              size="md"
              aria-label="次の動画に移動"
              icon={
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="text-current">
                  <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              }
              iconPosition="right"
            >
              次の動画
            </Button>
          )}
        </div>
      </nav>
    </div>
  );
}
