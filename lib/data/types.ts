/**
 * コース、セクション、動画の型定義
 */

export interface Video {
  id: string;
  sectionId: string;
  title: string;
  youtubeVideoId: string;
  duration: number; // 分単位
  order: number;
}

export interface Section {
  id: string;
  courseId: string;
  title: string;
  order: number;
  videos: Video[];
}

export interface Course {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  instructor: string;
  totalDuration: number; // 分単位
  sections: Section[];
}

/**
 * コースの統計情報を計算するヘルパー関数
 */
export function getCourseStats(course: Course) {
  const totalVideos = course.sections.reduce(
    (sum, section) => sum + section.videos.length,
    0
  );
  const totalSections = course.sections.length;

  return {
    totalVideos,
    totalSections,
    totalDuration: course.totalDuration,
  };
}

/**
 * コース内のすべての動画をフラットな配列で取得
 */
export function getAllVideos(course: Course): Video[] {
  return course.sections.flatMap((section) => section.videos);
}

/**
 * 動画IDからコース内の動画を検索
 */
export function findVideoById(
  course: Course,
  videoId: string
): Video | undefined {
  return getAllVideos(course).find((video) => video.id === videoId);
}

/**
 * 動画IDからセクションを検索
 */
export function findSectionByVideoId(
  course: Course,
  videoId: string
): Section | undefined {
  return course.sections.find((section) =>
    section.videos.some((video) => video.id === videoId)
  );
}

/**
 * 次の動画を取得
 */
export function getNextVideo(
  course: Course,
  currentVideoId: string
): Video | null {
  const allVideos = getAllVideos(course);
  const currentIndex = allVideos.findIndex(
    (video) => video.id === currentVideoId
  );

  if (currentIndex === -1 || currentIndex === allVideos.length - 1) {
    return null;
  }

  return allVideos[currentIndex + 1];
}

/**
 * 前の動画を取得
 */
export function getPreviousVideo(
  course: Course,
  currentVideoId: string
): Video | null {
  const allVideos = getAllVideos(course);
  const currentIndex = allVideos.findIndex(
    (video) => video.id === currentVideoId
  );

  if (currentIndex <= 0) {
    return null;
  }

  return allVideos[currentIndex - 1];
}

