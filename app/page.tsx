import { Metadata } from 'next';
import { getAllCourses } from '@/lib/data/courses';
import CourseCard from '@/components/course/CourseCard';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'コース一覧 | 動画配信プラットフォーム',
  description: 'あなたのスキルアップに役立つコースを探しましょう。Next.js、React、TypeScriptなど、実践的なコースを提供しています。',
};

export default async function HomePage() {
  const courses = getAllCourses();

  return (
    <main className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          コース一覧
        </h1>
        <p className="text-gray-600">
          あなたのスキルアップに役立つコースを探しましょう
        </p>
      </div>

      {courses.length === 0 ? (
        <div className="text-center py-12" role="status">
          <p className="text-gray-500">コースがありません</p>
        </div>
      ) : (
        <section aria-label="コース一覧">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {courses.map((course) => (
              <CourseCard key={course.id} course={course} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
