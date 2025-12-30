import Link from 'next/link';
import Button from '@/components/ui/Button';

export default function NotFound() {
  return (
    <div className="container mx-auto px-4 py-16 text-center">
      <h1 className="text-4xl font-bold text-gray-900 mb-4">404</h1>
      <p className="text-xl text-gray-600 mb-8">
        お探しのページが見つかりませんでした
      </p>
      <Button href="/" variant="primary">
        ホームに戻る
      </Button>
    </div>
  );
}

