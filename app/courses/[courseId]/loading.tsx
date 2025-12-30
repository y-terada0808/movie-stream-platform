export default function Loading() {
  return (
    <div className="min-h-screen">
      {/* ヒーローセクションスケルトン */}
      <section className="relative bg-[var(--background-secondary)] border-b border-[var(--border)]">
        <div className="container-custom py-8 lg:py-12">
          {/* パンくずリスト */}
          <div className="mb-6">
            <div className="h-4 w-32 bg-[var(--background-tertiary)] rounded animate-pulse" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
            {/* メインコンテンツ */}
            <div className="lg:col-span-3">
              {/* サムネイルスケルトン */}
              <div className="w-full aspect-video bg-[var(--background-tertiary)] rounded-xl mb-6 animate-pulse" />
              
              {/* タイトルスケルトン */}
              <div className="h-10 w-3/4 bg-[var(--background-tertiary)] rounded-lg mb-4 animate-pulse" />
              
              {/* メタ情報スケルトン */}
              <div className="flex gap-4 mb-6">
                <div className="h-8 w-24 bg-[var(--background-tertiary)] rounded animate-pulse" />
              </div>
              
              {/* 説明スケルトン */}
              <div className="space-y-2">
                <div className="h-4 w-full bg-[var(--background-tertiary)] rounded animate-pulse" />
                <div className="h-4 w-5/6 bg-[var(--background-tertiary)] rounded animate-pulse" />
                <div className="h-4 w-4/6 bg-[var(--background-tertiary)] rounded animate-pulse" />
              </div>
            </div>

            {/* サイドバースケルトン */}
            <div className="lg:col-span-2">
              <div className="bg-[var(--background-tertiary)] rounded-xl p-6 space-y-4">
                <div className="grid grid-cols-3 gap-4">
                  {[...Array(3)].map((_, i) => (
                    <div key={i} className="h-20 bg-[var(--background-secondary)] rounded-lg animate-pulse" />
                  ))}
                </div>
                <div className="h-12 bg-[var(--accent)] bg-opacity-20 rounded-xl animate-pulse" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* カリキュラムスケルトン */}
      <section className="py-12 lg:py-16">
        <div className="container-custom">
          <div className="h-8 w-40 bg-[var(--background-tertiary)] rounded-lg mb-8 animate-pulse" />
          
          <div className="space-y-4">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="bg-[var(--background-secondary)] border border-[var(--border)] rounded-xl overflow-hidden">
                <div className="px-6 py-4 border-b border-[var(--border)] bg-[var(--background-tertiary)]">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-[var(--background-secondary)] rounded-lg animate-pulse" />
                    <div className="h-5 w-48 bg-[var(--background-secondary)] rounded animate-pulse" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
