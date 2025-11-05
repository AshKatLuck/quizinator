import ShowSingleQuestion from "./ShowSingleQuestion";
import Card from "../ui/Card";
export default function QuizDetails({ quiz }) {
  return (
    <>
      <div className="container border-2 border-gray-200 p-2 rounded-sm text-left pl-5">
        <h1 className="text-3xl text-center text-gray-600">{quiz.quizName}</h1>
        <p className="text-xl text-gray-500 pb-3 flex">
          <span className="w-2/10">Course :</span>
          <span className="w-2/10 text-primary">{quiz.course}</span>
        </p>
        <p className="text-xl text-gray-500 pb-3 flex">
          <span className="w-2/10">Date :</span>
          <span className="w-2/10 text-primary">{quiz.date}</span>
        </p>
        {quiz.questions.map((question, index) => (
          <ShowSingleQuestion
            question={question}
            key={Math.random()}
            index={index}
          />
        ))}
      </div>
    </>
  );
}
