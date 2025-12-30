'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import Button from '@/components/ui/Button';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Course detail error:', error);
  }, [error]);

  return (
    <div className="container mx-auto px-4 py-16 text-center">
      <h1 className="text-4xl font-bold text-gray-900 mb-4">
        エラーが発生しました
      </h1>
      <p className="text-xl text-gray-600 mb-8">
        コース情報の読み込み中にエラーが発生しました。
      </p>
      <div className="flex gap-4 justify-center">
        <Button onClick={reset} variant="primary">
          再試行
        </Button>
        <Button href="/" variant="outline">
          ホームに戻る
        </Button>
      </div>
    </div>
  );
}

