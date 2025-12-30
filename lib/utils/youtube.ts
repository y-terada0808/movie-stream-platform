/**
 * YouTube関連のユーティリティ関数
 */

/**
 * YouTube動画IDから埋め込みURLを生成
 * @param videoId YouTube動画ID
 * @returns 埋め込みURL
 */
export function getYouTubeEmbedUrl(videoId: string): string {
  return `https://www.youtube.com/embed/${videoId}`;
}

/**
 * YouTube動画IDからサムネイルURLを生成
 * @param videoId YouTube動画ID
 * @param quality 画質 ('default' | 'medium' | 'high' | 'standard' | 'maxres')
 * @returns サムネイルURL
 */
export function getYouTubeThumbnailUrl(
  videoId: string,
  quality: 'default' | 'medium' | 'high' | 'standard' | 'maxres' = 'high'
): string {
  const qualityMap = {
    default: 'default',
    medium: 'mqdefault',
    high: 'hqdefault',
    standard: 'sddefault',
    maxres: 'maxresdefault',
  };

  return `https://img.youtube.com/vi/${videoId}/${qualityMap[quality]}.jpg`;
}

/**
 * YouTube URLから動画IDを抽出
 * @param url YouTube URL
 * @returns 動画IDまたはnull
 */
export function extractVideoIdFromUrl(url: string): string | null {
  const patterns = [
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([^&\n?#]+)/,
    /youtube\.com\/watch\?.*v=([^&\n?#]+)/,
  ];

  for (const pattern of patterns) {
    const match = url.match(pattern);
    if (match && match[1]) {
      return match[1];
    }
  }

  return null;
}

