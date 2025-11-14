const dbUrl = import.meta.env.VITE_DB_URL;
import { useState } from "react";
import shuffle from "../../../util/shuffle";
import ShowQuestionForQuiz from "./ShowQuestionForQuiz";
import { useLoaderData } from "react-router-dom";
export default function StartQuiz() {
  const quiz = useLoaderData();
  const questions = shuffle(quiz.questions);
  const [index, setIndex] = useState(0);
  function handleClickNext() {
    if (index < questions.length) {
      setIndex((prevIndex) => ++prevIndex);
    }
  }
  function handleClickPrev() {
    if (index >= 0) {
      setIndex((prevIndex) => --prevIndex);
    }
  }
  let content;
  if (quiz.length !== 0) {
    content = (
      <ShowQuestionForQuiz
        question={questions[index]}
        key={questions[index].questionId}
        handleClickNext={handleClickNext}
        handleClickPrev={handleClickPrev}
      />
    );
  }
  return (
    <>
      {quiz.length == 0 && <p>Loading..</p>}
      {quiz.length !== 0 && (
        <div className="flex flex-col items-center justify-center w-full">
          <h1>Start Quiz</h1>
          {content}
          {/* {questions.map((question, index) => (
            <ShowQuestionForQuiz
              question={question}
              key={question.questionId}
            />
          ))} */}
        </div>
      )}
    </>
  );
}

export async function loader({ request, params }) {
  const { quizId } = params;

  const response = await fetch(`${dbUrl}/quiz/${quizId}/start`);
  const quiz = await response.json();
  return quiz;
}
