import AddCourseTile from "../components/course/AddCourseTile";
import ShowCourseList from "../components/course/ShowCourseList";
export default function CourseHome() {
  return (
    <>
      <div className="flex flex-col items-center border-gray-200 shadow-sm border-2 w-4/5 h-auto rounded-sm">
        <div className="w-1/2 mt-5 mb-5">
          <AddCourseTile />
        </div>

        <div className="w-3/4 text-left h-auto">
          <ShowCourseList />
        </div>
      </div>
    </>
  );
}
