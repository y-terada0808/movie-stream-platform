export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--background)]">
      <div className="text-center">
        {/* ローディングスピナー */}
        <div className="relative w-16 h-16 mx-auto mb-6">
          <div className="absolute inset-0 rounded-full border-4 border-[var(--border)]" />
          <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-[var(--accent)] animate-spin" />
        </div>
        
        {/* ローディングテキスト */}
        <p className="text-sm text-[var(--foreground-muted)]">読み込み中...</p>
      </div>
    </div>
  );
}
