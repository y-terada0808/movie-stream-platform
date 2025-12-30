import { Course } from './types';

/**
 * モックデータ: コース一覧
 * 
 * 実際のプロジェクトでは、データベースやAPIから取得します。
 */

export const mockCourses: Course[] = [
  {
    id: 'nextjs-complete-guide',
    title: 'Next.js完全ガイド - App Routerで学ぶモダンWeb開発',
    description:
      'Next.js 16のApp Routerを使ったモダンなWebアプリケーション開発を学ぶ包括的なコースです。サーバーコンポーネント、ルーティング、データフェッチングなど、実践的な内容を網羅しています。',
    thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=450&fit=crop',
    instructor: '山田 太郎',
    totalDuration: 480, // 8時間
    sections: [
      {
        id: 'section-1',
        courseId: 'nextjs-complete-guide',
        title: 'Next.js入門',
        order: 1,
        videos: [
          {
            id: 'video-1-1',
            sectionId: 'section-1',
            title: 'Next.jsとは？',
            youtubeVideoId: 'dQw4w9WgXcQ', // サンプル動画ID（実際の動画IDに置き換えてください）
            duration: 15,
            order: 1,
          },
          {
            id: 'video-1-2',
            sectionId: 'section-1',
            title: 'プロジェクトのセットアップ',
            youtubeVideoId: 'dQw4w9WgXcQ',
            duration: 20,
            order: 2,
          },
          {
            id: 'video-1-3',
            sectionId: 'section-1',
            title: 'App Routerの基本',
            youtubeVideoId: 'dQw4w9WgXcQ',
            duration: 25,
            order: 3,
          },
        ],
      },
      {
        id: 'section-2',
        courseId: 'nextjs-complete-guide',
        title: 'ルーティングとナビゲーション',
        order: 2,
        videos: [
          {
            id: 'video-2-1',
            sectionId: 'section-2',
            title: 'ファイルベースルーティング',
            youtubeVideoId: 'dQw4w9WgXcQ',
            duration: 30,
            order: 1,
          },
          {
            id: 'video-2-2',
            sectionId: 'section-2',
            title: '動的ルーティング',
            youtubeVideoId: 'dQw4w9WgXcQ',
            duration: 35,
            order: 2,
          },
          {
            id: 'video-2-3',
            sectionId: 'section-2',
            title: 'ルートグループとレイアウト',
            youtubeVideoId: 'dQw4w9WgXcQ',
            duration: 28,
            order: 3,
          },
        ],
      },
      {
        id: 'section-3',
        courseId: 'nextjs-complete-guide',
        title: 'データフェッチング',
        order: 3,
        videos: [
          {
            id: 'video-3-1',
            sectionId: 'section-3',
            title: 'サーバーコンポーネントでのデータフェッチ',
            youtubeVideoId: 'dQw4w9WgXcQ',
            duration: 40,
            order: 1,
          },
          {
            id: 'video-3-2',
            sectionId: 'section-3',
            title: 'Route Handlerの作成',
            youtubeVideoId: 'dQw4w9WgXcQ',
            duration: 35,
            order: 2,
          },
        ],
      },
    ],
  },
  {
    id: 'react-fundamentals',
    title: 'React基礎から応用まで - 実践的なコンポーネント設計',
    description:
      'Reactの基礎から応用まで、実践的なコンポーネント設計パターンを学ぶコースです。Hooks、状態管理、パフォーマンス最適化など、実務で使える知識を身につけます。',
    thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=450&fit=crop',
    instructor: '佐藤 花子',
    totalDuration: 360, // 6時間
    sections: [
      {
        id: 'section-react-1',
        courseId: 'react-fundamentals',
        title: 'Reactの基礎',
        order: 1,
        videos: [
          {
            id: 'video-react-1-1',
            sectionId: 'section-react-1',
            title: 'コンポーネントとは？',
            youtubeVideoId: 'dQw4w9WgXcQ',
            duration: 20,
            order: 1,
          },
          {
            id: 'video-react-1-2',
            sectionId: 'section-react-1',
            title: 'JSXの書き方',
            youtubeVideoId: 'dQw4w9WgXcQ',
            duration: 25,
            order: 2,
          },
        ],
      },
      {
        id: 'section-react-2',
        courseId: 'react-fundamentals',
        title: 'Hooksの活用',
        order: 2,
        videos: [
          {
            id: 'video-react-2-1',
            sectionId: 'section-react-2',
            title: 'useStateとuseEffect',
            youtubeVideoId: 'dQw4w9WgXcQ',
            duration: 30,
            order: 1,
          },
          {
            id: 'video-react-2-2',
            sectionId: 'section-react-2',
            title: 'カスタムHooksの作成',
            youtubeVideoId: 'dQw4w9WgXcQ',
            duration: 35,
            order: 2,
          },
        ],
      },
    ],
  },
  {
    id: 'typescript-mastery',
    title: 'TypeScript完全マスター - 型安全なコードを書く',
    description:
      'TypeScriptの型システムを深く理解し、型安全なコードを書くための実践的なコースです。高度な型操作、ジェネリクス、ユーティリティ型など、実務で役立つ知識を学びます。',
    thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=450&fit=crop',
    instructor: '鈴木 一郎',
    totalDuration: 420, // 7時間
    sections: [
      {
        id: 'section-ts-1',
        courseId: 'typescript-mastery',
        title: 'TypeScriptの基礎',
        order: 1,
        videos: [
          {
            id: 'video-ts-1-1',
            sectionId: 'section-ts-1',
            title: '型の基本',
            youtubeVideoId: 'dQw4w9WgXcQ',
            duration: 25,
            order: 1,
          },
          {
            id: 'video-ts-1-2',
            sectionId: 'section-ts-1',
            title: 'インターフェースと型エイリアス',
            youtubeVideoId: 'dQw4w9WgXcQ',
            duration: 30,
            order: 2,
          },
        ],
      },
    ],
  },
];

/**
 * コースIDからコースを取得
 */
export function getCourseById(courseId: string): Course | undefined {
  return mockCourses.find((course) => course.id === courseId);
}

/**
 * すべてのコースを取得
 */
export function getAllCourses(): Course[] {
  return mockCourses;
}

