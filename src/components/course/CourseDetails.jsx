import { useNavigate, useLoaderData } from "react-router-dom";
import ShowQuizList from "../quiz/ShowQuizList";
export default function CourseDetails() {
  const data = useLoaderData();
  const course = data.course;
  const quizzes = data.quizzes;
  console.log(quizzes);
  const Navigate = useNavigate();
  function handleAddCourse() {
    Navigate(`/course/${course._id}/quiz/new`);
  }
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
        <div className="flex flex-col items-center w-10/12 border-2 border-gray-200 shadow-sm rounded-sm">
          <span className="w-full flex bg-blue-200 py-3 justify-between">
            <h1 className="text-2xl text-gray-600  w-3/4 text-left ml-5 pt-2">
              Quizzes
            </h1>
            <span className="w-1/4 flex justify-center">
              <button
                className="btn btn-lg btn-primary mx-3"
                onClick={handleAddCourse}
              >
                New Quiz
              </button>
            </span>
          </span>
        </div>
        <div className="flex flex-col items-center w-10/12 border-2 border-gray-200 shadow-sm rounded-sm">
          {quizzes.length == 0 && (
            <p className="py-3 text-gray-600">No quiz added..</p>
          )}
          {quizzes.length != 0 && <ShowQuizList quizzes={quizzes} />}
        </div>
      </div>
    </>
  );
}
export async function loader({ request, params }) {
  const { courseId } = params;
  let quizzesInCourse;
  const response = await fetch(`http://localhost:3000/course/${courseId}`);
  const course = await response.json();
  const response2 = await fetch(
    `http://localhost:3000/course/${courseId}/quiz`
  );
  if (response2.status == 200) {
    quizzesInCourse = await response2.json();
  } else {
    quizzesInCourse = null;
  }

  const data = {
    course: course,
    quizzes: quizzesInCourse,
  };
  return data;
}
