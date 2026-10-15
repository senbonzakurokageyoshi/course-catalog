import Link from "next/link";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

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
    <Link href={`/courses/${id}`}>
      <Card className="hover:shadow-md hover:border-blue-300 transition">
        <CardHeader>
          <CardTitle>{title}</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-gray-600 text-sm mb-4">{description}</p>
          <div className="flex items-center justify-between text-sm text-gray-500">
            <span className="bg-blue-50 text-blue-700 px-2 py-0.5 rounded font-medium">
              {credits} кредитов
            </span>
            <Button variant="ghost" size="sm">❤ {likes}</Button>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
