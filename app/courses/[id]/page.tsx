import { notFound } from "next/navigation";
import { getCourse, getCourses } from "@/lib/courses";
import LikeButton from "@/components/LikeButton";
import Link from "next/link";

export async function generateStaticParams() {
  const courses = await getCourses();
  return courses.map((course) => ({ id: course.id }));
}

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

      <LikeButton initialLikes={course.likes} />
    </section>
  );
}
