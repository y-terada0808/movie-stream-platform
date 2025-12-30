/**
 * アプリケーションの設定定数
 */

export const APP_CONFIG = {
  name: '動画配信プラットフォーム',
  description: 'Udemyクローンを参考にした動画配信プラットフォーム',
  url: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
} as const;

export const YOUTUBE_CONFIG = {
  embedUrl: 'https://www.youtube.com/embed',
  thumbnailUrl: 'https://img.youtube.com/vi',
} as const;

