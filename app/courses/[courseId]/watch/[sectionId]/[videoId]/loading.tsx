export default function Loading() {
  return (
    <div className="min-h-screen bg-[var(--background)]">
      {/* ヘッダーバースケルトン */}
      <div className="sticky top-16 z-40 bg-[var(--background-secondary)] border-b border-[var(--border)]">
        <div className="container-custom py-3">
          <div className="flex items-center gap-4">
            <div className="h-5 w-32 bg-[var(--background-tertiary)] rounded animate-pulse" />
            <div className="h-4 w-px bg-[var(--border)]" />
            <div className="h-5 w-48 bg-[var(--background-tertiary)] rounded animate-pulse" />
          </div>
        </div>
      </div>

      {/* メインコンテンツ */}
      <div className="container-custom py-6 lg:py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          {/* 動画エリア */}
          <div className="lg:col-span-2 space-y-4">
            {/* 動画プレイヤースケルトン */}
            <div className="w-full aspect-video bg-[var(--background-secondary)] rounded-xl border border-[var(--border)] animate-pulse flex items-center justify-center">
              <div className="relative w-16 h-16">
                <div className="absolute inset-0 rounded-full border-4 border-[var(--border)]" />
                <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-[var(--accent)] animate-spin" />
              </div>
            </div>

            {/* 動画情報スケルトン */}
            <div className="bg-[var(--background-secondary)] border border-[var(--border)] rounded-xl p-5 space-y-4">
              <div className="flex items-center gap-2">
                <div className="h-6 w-24 bg-[var(--background-tertiary)] rounded-md animate-pulse" />
                <div className="h-5 w-32 bg-[var(--background-tertiary)] rounded animate-pulse" />
              </div>
              <div className="h-7 w-3/4 bg-[var(--background-tertiary)] rounded animate-pulse" />
              <div className="h-4 w-28 bg-[var(--background-tertiary)] rounded animate-pulse" />
            </div>
          </div>

          {/* サイドバースケルトン */}
          <div className="lg:col-span-1">
            <div className="bg-[var(--background-secondary)] border border-[var(--border)] rounded-xl overflow-hidden">
              {/* ヘッダー */}
              <div className="p-4 border-b border-[var(--border)] bg-[var(--background-tertiary)]">
                <div className="flex items-center justify-between mb-3">
                  <div className="h-5 w-24 bg-[var(--background-secondary)] rounded animate-pulse" />
                  <div className="h-4 w-16 bg-[var(--background-secondary)] rounded animate-pulse" />
                </div>
                <div className="h-1.5 w-full bg-[var(--background)] rounded-full" />
              </div>

              {/* セクションリスト */}
              <div className="divide-y divide-[var(--border)]">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="px-4 py-3">
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-6 h-6 bg-[var(--background-tertiary)] rounded-md animate-pulse" />
                      <div className="h-4 w-32 bg-[var(--background-tertiary)] rounded animate-pulse" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
