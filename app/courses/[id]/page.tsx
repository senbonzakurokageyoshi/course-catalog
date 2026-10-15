import { notFound } from "next/navigation";
import { getCourse } from "@/lib/courses";
import LikeButton from "@/components/LikeButton";
import { EnrollForm } from "@/components/EnrollForm";
import Link from "next/link";

export default async function CoursePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const course = await getCourse(id);

  if (!course) {
    notFound();
  }

  return (
    <section className="max-w-2xl mx-auto py-6">
      <Link
        href="/courses"
        className="text-sm text-blue-600 hover:underline mb-6 inline-block"
      >
        ← Все курсы
      </Link>

      <h1 className="text-3xl font-bold text-gray-900 mb-3">{course.title}</h1>
      <p className="text-gray-600 text-lg mb-6">{course.description}</p>

      <div className="flex items-center gap-4 mb-8">
        <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
          {course.credits} кредитов
        </span>
        {course.isElective && (
          <span className="bg-yellow-50 text-yellow-700 px-3 py-1 rounded-full text-sm font-medium">
            Элективный
          </span>
        )}
      </div>

      <LikeButton courseId={course.id} initialLikes={course.likes} />

      <div className="mt-8">
        <h2 className="text-xl font-semibold mb-4">Записаться на курс</h2>
        <EnrollForm courseId={course.id} />
      </div>
    </section>
  );
}
