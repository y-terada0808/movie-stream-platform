# 技術スタック

## フロントエンド

### フレームワーク
- **Next.js**: `16.1.1`
  - App Router使用
  - サーバーサイドレンダリング（SSR）
  - 静的サイト生成（SSG）

### 言語
- **TypeScript**: `^5`
  - 型安全性の確保
  - 開発体験の向上

### UIライブラリ
- **React**: `19.2.3`
- **React DOM**: `19.2.3`

### スタイリング
- **Tailwind CSS**: `^4`
  - ユーティリティファーストのCSSフレームワーク
  - レスポンシブデザイン対応
- **PostCSS**: `@tailwindcss/postcss ^4`

### 動画埋め込み
- **YouTube IFrame Player API**
  - YouTube動画の埋め込みと制御

## 開発ツール

### リンター・フォーマッター
- **ESLint**: `^9`
- **ESLint Config Next**: `16.1.1`
  - Next.js用のESLint設定

### 型定義
- **@types/node**: `^20`
- **@types/react**: `^19`
- **@types/react-dom**: `^19`

## データ管理

### 現状
- 静的データ（JSONファイルまたはTypeScriptファイル）
- データベースなし（MVP段階）

### 将来の拡張予定
- データベース（PostgreSQL / MySQL / MongoDB等）
- ORM（Prisma / TypeORM等）
- 状態管理（Zustand / Jotai等、必要に応じて）

## パッケージマネージャー
- **npm**（package-lock.json使用）

## デプロイメント（予定）
- **Vercel**（推奨）
- その他のプラットフォーム（Netlify、AWS等）

## バージョン管理
- **Git**

## 追加検討中のライブラリ

### UIコンポーネント
- [ ] アイコンライブラリ（react-icons / lucide-react等）
- [ ] モーダル・ダイアログ（必要に応じて）
- [ ] スケルトンローダー（ローディング状態表示）

### ユーティリティ
- [ ] 日付処理（date-fns / dayjs等）
- [ ] フォーム管理（react-hook-form等、将来の認証機能で使用）
- [ ] HTTPクライアント（fetch APIで十分だが、必要に応じてaxios等）

### 状態管理
- [ ] 現時点では不要（ReactのuseState/useContextで対応）
- [ ] 将来の拡張時に検討（Zustand、Jotai等）

## 更新履歴

### 2024-XX-XX
- Next.js 16.1.1導入
- React 19.2.3導入
- TypeScript 5導入
- Tailwind CSS 4導入

