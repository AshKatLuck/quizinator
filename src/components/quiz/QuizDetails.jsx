import ShowSingleQuestion from "./ShowSingleQuestion";
import { Link } from "react-router-dom";
import formatDate from "../../../util/formatDate";
export default function QuizDetails({ quiz }) {
  return (
    <>
      {!quiz && <p>Loading..</p>}
      {quiz && (
        <div className="container border-2 border-gray-200 p-2 rounded-sm text-left pl-5">
          <div className="flex ">
            <h1 className="text-3xl text-center text-gray-600 flex-1">
              {quiz.title}
            </h1>
            <Link
              className="btn btn-primary rouded-sm text-lg mx-5 mt-3"
              to={`/quiz/${quiz._id}/start`}
            >
              StartQuiz
            </Link>
          </div>

          <p className="text-xl text-gray-500 pb-3 flex">
            <span className="w-2/10">Course :</span>
            <span className="w-2/10 text-primary">{quiz.courseCode}</span>
          </p>
          <p className="text-xl text-gray-500 pb-3 flex">
            <span className="w-2/10">Date :</span>
            <span className="w-2/10 text-primary">
              {formatDate(quiz.dateCreated)}
            </span>
          </p>
          {quiz.questions.map((question, index) => (
            <ShowSingleQuestion
              question={question}
              key={Math.random()}
              index={index}
            />
          ))}
        </div>
      )}
    </>
  );
}
// export async function loader({ request, params }) {
//   const { quizId } = params;
//   const response = await fetch(`http://localhost:3000/quiz/${quizId}`);
//   const quiz = await response.json();
//   console.log({ quiz });
//   return quiz;
// }
