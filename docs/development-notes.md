# 開発メモ

このファイルには、開発中に気づいたこと、学んだこと、メモなどを記録します。

---

## 2024-XX-XX

### プロジェクト開始
- Next.js 16.1.1を使用
- App Routerで開発を進める
- TypeScriptで型安全性を確保

### プロジェクト完了
- Phase 1-4の実装完了
- Phase 5の品質向上完了（パフォーマンス最適化、アクセシビリティ対応）
- Phase 6のデプロイ準備完了
- 全体進捗率: 90%

### 実装時の注意点
- `export const dynamic`と`import dynamic`の名前衝突に注意
- サーバーコンポーネントでは`ssr: false`が使えない
- YouTube IFrame APIはクライアント側でのみ動作
- 進捗管理はローカルストレージを使用（カスタムイベントで更新通知）

---

## 技術的な気づき

### YouTube埋め込みについて
- YouTube IFrame Player APIを使用する場合、APIキーが必要になる可能性がある
- 動画終了イベントの検知には`onStateChange`イベントを使用
- 状態コード: `YT.PlayerState.ENDED` (0) で動画終了を検知可能

### Next.js App Routerについて
- サーバーコンポーネントとクライアントコンポーネントの使い分けが重要
- 動的なインタラクションが必要な部分は`'use client'`ディレクティブが必要

### Tailwind CSS 4について
- 新しいバージョンで構文が変更されている可能性がある
- ドキュメントを確認しながら進める

---

## デザインに関するメモ

### UdemyのUI参考ポイント
- コースカードは横長のカード形式
- 動画プレイヤーは左側、セクション一覧は右側（デスクトップ）
- モバイルでは縦積みレイアウト
- 視聴済み動画にはチェックマークが表示される

### カラースキーム
- （デザインが決まったら記録）

---

## パフォーマンスに関するメモ

- YouTube埋め込みは重いので、遅延読み込みを検討
- 画像はNext.jsの`Image`コンポーネントを使用
- 動的インポートでコード分割を検討

---

## バグ・課題

### 解決済み
- （記録なし）

### 未解決
- （記録なし）

---

## 参考リンク

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [YouTube IFrame Player API](https://developers.google.com/youtube/iframe_api_reference)
- [Udemy](https://www.udemy.com/) - UI参考

---

## その他のメモ

- （自由に記録）

