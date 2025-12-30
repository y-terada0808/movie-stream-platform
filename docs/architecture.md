# アーキテクチャ設計

## ディレクトリ構造

```
movie-stream-platform-with-cursor/
├── app/                          # Next.js App Router
│   ├── (routes)/                 # ルートグループ
│   │   ├── page.tsx             # トップページ（コース一覧）
│   │   ├── courses/
│   │   │   ├── [courseId]/
│   │   │   │   ├── page.tsx     # コース詳細ページ
│   │   │   │   └── watch/
│   │   │   │       ├── page.tsx # コース視聴ページ
│   │   │   │       └── [sectionId]/
│   │   │   │           └── [videoId]/
│   │   │   │               └── page.tsx # 特定動画視聴ページ
│   ├── layout.tsx               # ルートレイアウト
│   ├── globals.css              # グローバルスタイル
│   └── favicon.ico
├── components/                   # 再利用可能なコンポーネント
│   ├── ui/                      # 基本UIコンポーネント
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   └── ...
│   ├── course/                  # コース関連コンポーネント
│   │   ├── CourseCard.tsx
│   │   ├── CourseDetail.tsx
│   │   ├── CoursePlayer.tsx
│   │   └── SectionList.tsx
│   └── layout/                  # レイアウトコンポーネント
│       ├── Header.tsx
│       ├── Footer.tsx
│       └── Sidebar.tsx
├── lib/                         # ユーティリティ・ヘルパー
│   ├── data/                    # データ関連
│   │   ├── courses.ts           # コースデータ
│   │   └── types.ts             # 型定義
│   ├── utils/                   # ユーティリティ関数
│   │   ├── youtube.ts           # YouTube関連関数
│   │   └── format.ts            # フォーマット関数
│   └── constants/               # 定数
│       └── config.ts
├── public/                      # 静的ファイル
│   └── images/                  # 画像ファイル
├── docs/                        # ドキュメント
│   ├── requirements.md
│   ├── tech-stack.md
│   ├── progress.md
│   └── architecture.md
└── types/                       # グローバル型定義
    └── index.ts
```

## データフロー

### コースデータの流れ

```
静的データ（lib/data/courses.ts）
    ↓
ページコンポーネント（app/）
    ↓
表示コンポーネント（components/course/）
    ↓
UI表示
```

### 動画視聴の流れ

```
ユーザーが動画を選択
    ↓
URLパラメータから動画IDを取得
    ↓
コースデータから動画情報を取得
    ↓
YouTube埋め込みプレイヤーに動画IDを渡す
    ↓
動画再生
    ↓
動画終了イベントを検知
    ↓
次の動画へ自動遷移（オプション）
```

## コンポーネント設計

### コンポーネント階層

```
App Layout
├── Header
├── Main Content
│   ├── CourseListPage
│   │   └── CourseCard (複数)
│   ├── CourseDetailPage
│   │   ├── CourseInfo
│   │   └── SectionPreview
│   └── CourseWatchPage
│       ├── VideoPlayer
│       └── SectionList
│           └── VideoItem (複数)
└── Footer
```

### 主要コンポーネント

#### CourseCard
- **責務**: コース情報をカード形式で表示
- **Props**: `course: Course`
- **状態**: なし（プレゼンテーショナルコンポーネント）

#### CourseDetail
- **責務**: コースの詳細情報を表示
- **Props**: `course: Course`
- **状態**: なし

#### CoursePlayer
- **責務**: YouTube動画の再生と制御
- **Props**: `video: Video`, `onVideoEnd?: () => void`
- **状態**: 再生状態、進捗

#### SectionList
- **責務**: セクションと動画の一覧を表示
- **Props**: `sections: Section[]`, `currentVideoId: string`, `onVideoSelect: (videoId: string) => void`
- **状態**: 展開/折りたたみ状態

## 状態管理

### 現状（MVP）
- Reactの`useState`と`useContext`で対応
- サーバーコンポーネントを活用して状態管理を最小化

### 将来の拡張
- グローバル状態が必要になった場合、ZustandやJotaiを導入検討
- 認証状態はContext APIで管理

## ルーティング設計

### ルート定義

| パス | ページ | 説明 |
|------|--------|------|
| `/` | トップページ | コース一覧 |
| `/courses/[courseId]` | コース詳細 | コース情報とセクション一覧 |
| `/courses/[courseId]/watch` | コース視聴 | デフォルトで最初の動画を表示 |
| `/courses/[courseId]/watch/[sectionId]/[videoId]` | 特定動画視聴 | 特定の動画を直接表示 |

### 動的ルーティング

Next.jsのApp Routerの動的セグメントを使用：
- `[courseId]`: コースID
- `[sectionId]`: セクションID
- `[videoId]`: 動画ID

## データモデル

### 型定義

```typescript
// lib/data/types.ts

export interface Course {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  instructor: string;
  totalDuration: number; // 分単位
  sections: Section[];
}

export interface Section {
  id: string;
  courseId: string;
  title: string;
  order: number;
  videos: Video[];
}

export interface Video {
  id: string;
  sectionId: string;
  title: string;
  youtubeVideoId: string;
  duration: number; // 分単位
  order: number;
}
```

### データストレージ

- **現状**: TypeScriptファイル内の静的データ
- **将来**: データベースまたはCMS

## YouTube埋め込み戦略

### 実装方法

1. **YouTube IFrame Player API**
   - より細かい制御が可能
   - 動画終了イベントの検知が容易

2. **iframe埋め込み**
   - シンプルな実装
   - イベント検知には`postMessage`を使用

### 推奨実装

YouTube IFrame Player APIを使用して、動画終了イベントを検知し、次の動画へ自動遷移する機能を実装。

## パフォーマンス最適化

### 画像最適化
- Next.jsの`Image`コンポーネントを使用
- コースサムネイルの遅延読み込み

### コード分割
- 動的インポートでコンポーネントを分割
- 動画プレイヤーは必要時のみ読み込み

### キャッシング
- 静的データのキャッシュ
- 将来のAPIレスポンスのキャッシュ

## セキュリティ考慮事項

### YouTube埋め込み
- `sandbox`属性の適切な設定
- `allow`属性で必要な権限のみ許可

### XSS対策
- ユーザー入力のサニタイズ（将来の拡張時）
- ReactのデフォルトのXSS保護を活用

## アクセシビリティ

- セマンティックHTMLの使用
- ARIA属性の適切な設定
- キーボードナビゲーション対応
- スクリーンリーダー対応

## レスポンシブデザイン

### ブレークポイント（Tailwind CSS基準）

- **sm**: 640px以上（スマートフォン横向き）
- **md**: 768px以上（タブレット）
- **lg**: 1024px以上（デスクトップ）
- **xl**: 1280px以上（大型デスクトップ）

### レイアウト戦略

- モバイル: 縦積みレイアウト
- タブレット: 2カラムレイアウト
- デスクトップ: サイドバー + メインコンテンツ

