import { useParams, useLoaderData } from "react-router-dom";
export default function CourseDetails() {
  const { courseId } = useParams();
  const course = useLoaderData();
  return (
    <>
      <div className="flex flex-col w-full items-center">
        <div className="flex flex-col items-center w-10/12 border-2 border-gray-200 shadow-sm rounded-sm m-5">
          <h1 className="text-2xl text-gray-600 bg-blue-200 w-full py-3 ">
            Course Details
          </h1>
          <div className="flex w-full p-3">
            <span className="text-left w-2/10 text-xl text-gray-500">
              Course Title:
            </span>
            <span className="text-left w-8/10 text-xl text-gray-500">
              {course.title}
            </span>
          </div>
          <div className="flex w-full p-3">
            <span className="text-left w-2/10 text-xl text-gray-500">
              Course Code:
            </span>
            <span className="text-left w-8/10 text-xl text-gray-500">
              {course.code}
            </span>
          </div>
          <div className="flex w-full p-3">
            <span className="text-left w-2/10 text-xl text-gray-500">
              Course Description:
            </span>
            <span className="text-left w-8/10 text-xl text-gray-500">
              {course.description}
            </span>
          </div>
        </div>
        <div className="flex flex-col items-center w-10/12 border-2 border-gray-200 shadow-sm rounded-sm m-5">
          <h1 className="text-2xl text-gray-600 bg-blue-200 w-full py-3 ">
            Quizzes
          </h1>
          <div className="flex w-full p-3">
            <span className="text-left w-2/10 text-xl text-gray-500">
              Course Title:
            </span>
            <span className="text-left w-8/10 text-xl text-gray-500">
              {course.title}
            </span>
          </div>
          <div className="flex w-full p-3">
            <span className="text-left w-2/10 text-xl text-gray-500">
              Course Code:
            </span>
            <span className="text-left w-8/10 text-xl text-gray-500">
              {course.code}
            </span>
          </div>
          <div className="flex w-full p-3">
            <span className="text-left w-2/10 text-xl text-gray-500">
              Course Description:
            </span>
            <span className="text-left w-8/10 text-xl text-gray-500">
              {course.description}
            </span>
          </div>
        </div>
      </div>
    </>
  );
}
export async function loader({ request, params }) {
  const { courseId } = params;
  const response = await fetch(`http://localhost:3000/course/${courseId}`);
  const course = await response.json();
  return course;
}
