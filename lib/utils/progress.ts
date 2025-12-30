/**
 * 視聴進捗管理のユーティリティ関数
 * ローカルストレージを使用して視聴済み動画を保存
 */

const STORAGE_KEY = 'course-progress';

interface ProgressData {
  [courseId: string]: {
    watchedVideos: string[]; // 視聴済み動画IDの配列
    lastWatchedVideo?: string; // 最後に視聴した動画ID
    lastWatchedSection?: string; // 最後に視聴したセクションID
  };
}

/**
 * ローカルストレージから進捗データを取得
 */
function getProgressData(): ProgressData {
  if (typeof window === 'undefined') {
    return {};
  }

  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : {};
  } catch (error) {
    console.error('Failed to load progress data:', error);
    return {};
  }
}

/**
 * ローカルストレージに進捗データを保存
 */
function saveProgressData(data: ProgressData): void {
  if (typeof window === 'undefined') {
    return;
  }

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.error('Failed to save progress data:', error);
  }
}

/**
 * 動画を視聴済みとしてマーク
 */
export function markVideoAsWatched(
  courseId: string,
  videoId: string,
  sectionId?: string
): void {
  const progress = getProgressData();

  if (!progress[courseId]) {
    progress[courseId] = {
      watchedVideos: [],
    };
  }

  // 既に視聴済みでない場合のみ追加
  const wasNew = !progress[courseId].watchedVideos.includes(videoId);
  if (wasNew) {
    progress[courseId].watchedVideos.push(videoId);
  }

  // 最後に視聴した動画とセクションを更新
  progress[courseId].lastWatchedVideo = videoId;
  if (sectionId) {
    progress[courseId].lastWatchedSection = sectionId;
  }

  saveProgressData(progress);

  // カスタムイベントを発火してコンポーネントに通知
  if (typeof window !== 'undefined') {
    window.dispatchEvent(
      new CustomEvent('course-progress-updated', {
        detail: { courseId, videoId, sectionId },
      })
    );
  }
}

/**
 * 動画が視聴済みかどうかを確認
 */
export function isVideoWatched(courseId: string, videoId: string): boolean {
  const progress = getProgressData();
  return progress[courseId]?.watchedVideos.includes(videoId) ?? false;
}

/**
 * コースの視聴進捗率を取得（0-100）
 */
export function getCourseProgress(
  courseId: string,
  totalVideos: number
): number {
  const progress = getProgressData();
  const watchedCount = progress[courseId]?.watchedVideos.length ?? 0;

  if (totalVideos === 0) {
    return 0;
  }

  return Math.round((watchedCount / totalVideos) * 100);
}

/**
 * コースの最後に視聴した動画IDを取得
 */
export function getLastWatchedVideo(courseId: string): string | null {
  const progress = getProgressData();
  return progress[courseId]?.lastWatchedVideo ?? null;
}

/**
 * コースの最後に視聴したセクションIDを取得
 */
export function getLastWatchedSection(courseId: string): string | null {
  const progress = getProgressData();
  return progress[courseId]?.lastWatchedSection ?? null;
}

/**
 * コースの進捗データをリセット
 */
export function resetCourseProgress(courseId: string): void {
  const progress = getProgressData();
  delete progress[courseId];
  saveProgressData(progress);
}

