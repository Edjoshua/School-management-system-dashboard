import { Card } from "@/components/ui/card";
import { MoreVertical } from "lucide-react";

interface Course {
  id: number;
  name: string;
  grade: number;
}

interface CourseGradesProps {
  courses: Course[];
}

const CourseGrades = ({ courses }: CourseGradesProps) => {
  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold">Course Grades</h3>
          <p className="text-sm text-muted-foreground">300 Level (Second Semester)</p>
        </div>
        <button className="text-muted-foreground hover:text-foreground">
          <MoreVertical className="w-5 h-5" />
        </button>
      </div>

      <div className="space-y-3">
        {courses.map((course) => (
          <div
            key={course.id}
            className="flex items-center justify-between py-2 border-b last:border-0"
          >
            <span className="text-sm font-medium">{course.name}</span>
            <span className="text-sm font-semibold text-muted-foreground">
              {course.grade}%
            </span>
          </div>
        ))}
      </div>
    </Card>
  );
};

export default CourseGrades;
