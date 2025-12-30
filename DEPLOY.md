# デプロイガイド

このドキュメントでは、動画配信プラットフォームをデプロイする手順を説明します。

## Vercelへのデプロイ（推奨）

### 前提条件

- GitHubアカウント
- Vercelアカウント（[無料で作成可能](https://vercel.com)）

### デプロイ手順

1. **GitHubリポジトリにプッシュ**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Vercelにログイン**
   - [Vercel](https://vercel.com)にアクセス
   - GitHubアカウントでログイン

3. **プロジェクトをインポート**
   - 「Add New...」→「Project」をクリック
   - GitHubリポジトリを選択
   - 「Import」をクリック

4. **設定の確認**
   - Framework Preset: Next.js（自動検出）
   - Root Directory: `./`（デフォルト）
   - Build Command: `npm run build`（デフォルト）
   - Output Directory: `.next`（デフォルト）
   - Install Command: `npm install`（デフォルト）

5. **デプロイ**
   - 「Deploy」ボタンをクリック
   - ビルドが完了するまで待機（通常1-2分）

6. **デプロイ完了**
   - デプロイが完了すると、URLが表示されます
   - 例: `https://your-project-name.vercel.app`

### 環境変数の設定

現在、環境変数は不要です。将来的に必要になった場合：

1. Vercelダッシュボードでプロジェクトを開く
2. 「Settings」→「Environment Variables」を選択
3. 変数を追加

### カスタムドメインの設定

1. Vercelダッシュボードでプロジェクトを開く
2. 「Settings」→「Domains」を選択
3. ドメインを追加
4. DNS設定を更新（Vercelの指示に従う）

## その他のデプロイプラットフォーム

### Netlify

1. [Netlify](https://www.netlify.com)にログイン
2. GitHubリポジトリを接続
3. ビルド設定：
   - Build command: `npm run build`
   - Publish directory: `.next`

### AWS Amplify

1. [AWS Amplify](https://aws.amazon.com/amplify/)にログイン
2. GitHubリポジトリを接続
3. ビルド設定を自動検出

### Docker（自己ホスティング）

```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]
```

## トラブルシューティング

### ビルドエラー

- Node.jsのバージョンを確認（18以上が必要）
- 依存関係が正しくインストールされているか確認
- `npm run build`をローカルで実行してエラーを確認

### 動画が表示されない

- YouTube動画IDが正しいか確認
- YouTube IFrame APIが正しく読み込まれているか確認
- ブラウザのコンソールでエラーを確認

### パフォーマンスの問題

- Next.jsの画像最適化が有効になっているか確認
- 動的インポートが正しく使用されているか確認
- VercelのAnalyticsでパフォーマンスを確認

## 本番環境での注意事項

1. **セキュリティ**
   - 環境変数はVercelのダッシュボードで管理
   - 機密情報をコードに含めない

2. **パフォーマンス**
   - 画像は`next/image`を使用
   - 動的インポートでコード分割
   - CDNを活用（Vercelが自動で提供）

3. **モニタリング**
   - Vercel Analyticsでパフォーマンスを監視
   - エラーログを確認

## サポート

問題が発生した場合は、以下を確認してください：

- [Next.js Documentation](https://nextjs.org/docs)
- [Vercel Documentation](https://vercel.com/docs)
- プロジェクトの`docs/`ディレクトリ内のドキュメント

