# 動画配信プラットフォーム

Udemyクローンを参考にした、月額制動画配信プラットフォームのMVP（最小実行可能製品）です。

## プロジェクト概要

このプロジェクトは、Next.js 16とReact 19を使用して構築された動画配信プラットフォームです。YouTube埋め込み動画を使用して、コース形式で動画コンテンツを提供します。

### 主な機能

- 📚 **コース一覧**: 複数のコースをカード形式で表示
- 📖 **コース詳細**: コースの詳細情報とセクション一覧を表示
- 🎥 **動画視聴**: YouTube埋め込みプレイヤーで動画を視聴
- 📊 **進捗管理**: 視聴済み動画のマーキングと進捗率の表示
- 🔄 **自動遷移**: 動画終了時に自動で次の動画へ遷移
- 📱 **レスポンシブデザイン**: モバイル、タブレット、デスクトップに対応

## 技術スタック

- **フレームワーク**: Next.js 16.1.1 (App Router)
- **言語**: TypeScript 5
- **UIライブラリ**: React 19.2.3
- **スタイリング**: Tailwind CSS 4
- **動画**: YouTube IFrame Player API

## セットアップ

### 必要な環境

- Node.js 18以上
- npm, yarn, pnpm, または bun

### インストール

```bash
# 依存関係のインストール
npm install

# 開発サーバーの起動
npm run dev
```

ブラウザで [http://localhost:3000](http://localhost:3000) を開いてください。

### ビルド

```bash
# 本番用ビルド
npm run build

# 本番サーバーの起動
npm start
```

## プロジェクト構造

```
movie-stream-platform-with-cursor/
├── app/                    # Next.js App Router
│   ├── page.tsx           # トップページ（コース一覧）
│   ├── courses/           # コース関連ページ
│   │   └── [courseId]/
│   │       ├── page.tsx   # コース詳細ページ
│   │       └── watch/     # コース視聴ページ
│   ├── layout.tsx         # ルートレイアウト
│   └── globals.css        # グローバルスタイル
├── components/            # 再利用可能なコンポーネント
│   ├── ui/               # 基本UIコンポーネント
│   ├── course/           # コース関連コンポーネント
│   └── layout/           # レイアウトコンポーネント
├── lib/                  # ユーティリティとヘルパー
│   ├── data/            # データと型定義
│   ├── utils/           # ユーティリティ関数
│   └── constants/       # 定数
└── docs/                # プロジェクトドキュメント
```

## デプロイ

### Vercelへのデプロイ

このプロジェクトはVercelに最適化されています。

1. [Vercel](https://vercel.com)にアカウントを作成
2. GitHubリポジトリを接続
3. プロジェクトをインポート
4. デプロイボタンをクリック

Vercelが自動的にNext.jsプロジェクトを検出し、最適な設定でデプロイします。

### 環境変数

現在、環境変数は不要です。将来的にAPIキーなどが必要になった場合は、Vercelのダッシュボードで設定できます。

## 開発ガイド

### コーディング規約

- TypeScriptの型定義を必ず使用
- コンポーネントはPascalCaseで命名
- 関数・変数はcamelCaseで命名
- Tailwind CSSを使用してスタイリング

### ドキュメント

詳細なドキュメントは`docs/`ディレクトリを参照してください：

- `docs/requirements.md` - 要件定義
- `docs/architecture.md` - アーキテクチャ設計
- `docs/tech-stack.md` - 技術スタック
- `docs/progress.md` - 進捗管理
- `docs/tasks.md` - タスク管理

## 今後の拡張予定

- ユーザー認証機能
- 決済機能（月額サブスクリプション）
- 視聴履歴の保存（サーバー側）
- お気に入り機能
- コメント・レビュー機能
- 検索機能
- カテゴリ・タグ機能

## ライセンス

このプロジェクトはプライベートプロジェクトです。

## 参考リンク

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [YouTube IFrame Player API](https://developers.google.com/youtube/iframe_api_reference)
