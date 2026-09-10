import Link from "next/link";

type CourseCardProps = {
  id: string;
  title: string;
  description: string;
  credits: number;
  likes: number;
};

export default function CourseCard({
  id,
  title,
  description,
  credits,
  likes,
}: CourseCardProps) {
  return (
    <Link
      href={`/courses/${id}`}
      className="block bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md hover:border-blue-300 transition-all p-6 group"
    >
      <h2 className="text-lg font-semibold text-gray-900 group-hover:text-blue-600 transition-colors mb-2">
        {title}
      </h2>
      <p className="text-gray-600 text-sm mb-4">{description}</p>
      <div className="flex items-center justify-between text-sm text-gray-500">
        <span className="bg-blue-50 text-blue-700 px-2 py-0.5 rounded font-medium">
          {credits} кредитов
        </span>
        <span>❤ {likes}</span>
      </div>
    </Link>
  );
}
