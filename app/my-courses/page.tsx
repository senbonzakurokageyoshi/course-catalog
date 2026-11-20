import { gql } from "@/lib/graphql";

const MY_COURSES = `
  query MyCourses($id: ID!) {
    student(id: $id) {
      name
      email
      enrollments {
        id
        enrolledAt
        course { title credits level isElective }
      }
    }
  }
`;

type MyCourses = {
  student: {
    name: string;
    email: string;
    enrollments: {
      id: string;
      enrolledAt: string;
      course: {
        title: string;
        credits: number;
        level: string;
        isElective: boolean;
      };
    }[];
  } | null;
};

const levelColor: Record<string, string> = {
  beginner:     "bg-green-100 text-green-700",
  intermediate: "bg-yellow-100 text-yellow-700",
  advanced:     "bg-red-100 text-red-700",
};

export default async function MyCoursesGraphQLPage() {
  const { student } = await gql<MyCourses>(MY_COURSES, { id: "2" });
  if (!student) throw new Error("Student not found");

  return (
    <div className="max-w-2xl mx-auto space-y-6">

      {/* header */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-5">
        <div className="flex items-center gap-3 mb-1">
          <span className="text-xs font-semibold uppercase tracking-widest text-blue-500">
            GraphQL
          </span>
          <span className="text-xs text-blue-400">— 1 запрос, 1 раунд</span>
        </div>
        <h1 className="text-2xl font-bold text-gray-900">{student.name}</h1>
        <p className="text-sm text-gray-500 mt-0.5">{student.email}</p>
        <p className="text-sm text-gray-600 mt-2">
          Записан на{" "}
          <span className="font-semibold">{student.enrollments.length}</span>{" "}
          {student.enrollments.length === 1 ? "курс" : "курса"}
        </p>
      </div>

      {/* courses */}
      <ul className="space-y-3">
        {student.enrollments.map(({ id, enrolledAt, course }) => (
          <li
            key={id}
            className="bg-white border border-gray-200 rounded-xl p-4 flex items-start justify-between gap-4 shadow-sm"
          >
            <div className="space-y-1">
              <p className="font-semibold text-gray-900">{course.title}</p>
              <div className="flex flex-wrap gap-2 text-xs">
                <span
                  className={`px-2 py-0.5 rounded-full font-medium ${levelColor[course.level] ?? "bg-gray-100 text-gray-600"}`}
                >
                  {course.level}
                </span>
                {course.isElective && (
                  <span className="px-2 py-0.5 rounded-full bg-purple-100 text-purple-700 font-medium">
                    elective
                  </span>
                )}
                <span className="px-2 py-0.5 rounded-full bg-gray-100 text-gray-600">
                  {course.credits} credits
                </span>
              </div>
              <p className="text-xs text-gray-400">
                Записан:{" "}
                {new Date(enrolledAt).toLocaleDateString("ru-RU", {
                  day: "numeric", month: "long", year: "numeric",
                })}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
