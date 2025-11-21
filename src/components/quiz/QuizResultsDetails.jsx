import ShowSingleQuestion from "./ShowSingleQuestion";

export default function QuizResultsDetails({ quiz }) {
  console.log({ quiz });
  return (
    <>
      {!quiz && <p>Loading..</p>}
      {quiz && (
        <div className="container border-2 border-gray-200 rounded-sm text-left pl-5 p-5">
          <h1 className="text-3xl text-center text-gray-600 flex-1 mb-5">
            Questions and Answers:
          </h1>
          {quiz.map((question, index) => (
            <ShowSingleQuestion
              question={question}
              key={question._id}
              index={index}
              userChoice={question.userChoice}
              isResult={true}
            />
          ))}
        </div>
      )}
    </>
  );
}
