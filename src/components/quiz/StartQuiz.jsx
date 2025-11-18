const dbUrl = import.meta.env.VITE_DB_URL;
import { useState, useContext, useEffect } from "react";
import shuffle from "../../../util/shuffle";
import ShowQuestionForQuiz from "./ShowQuestionForQuiz";
import { useLoaderData } from "react-router-dom";
import { CurrentQuizContext } from "../shop/CurrentQuizContext";
export default function StartQuiz() {
  const { quiz } = useLoaderData();

  const { addUserAnswerToQuiz } = useContext(CurrentQuizContext);
  const [questions, setQuestions] = useState(null);
  useEffect(() => {
    setQuestions(shuffle(quiz.questions));
  }, [quiz]);
  // const questions = shuffle(quiz.questions);
  const [index, setIndex] = useState(0);
  const [selectedChoiceId, setSelectedChoiceId] = useState(null);
  function handleClickNext() {
    if (index < questions.length) {
      const questionId = questions[index].questionId;
      const choiceId = selectedChoiceId;
      handleSelectAnswer(questionId, choiceId);
      setIndex((prevIndex) => prevIndex + 1);
    }
  }
  function handleClickPrev() {
    if (index >= 0) {
      setIndex((prevIndex) => Math.max(prevIndex - 1, 0));
    }
  }
  function handleSelectAnswer(questionId, choiceId) {
    // console.log({ questionId, choiceId });
    addUserAnswerToQuiz(questionId, choiceId);
  }
  let content;
  if (questions && questions.length !== 0) {
    content = (
      <ShowQuestionForQuiz
        question={questions[index]}
        key={questions[index].question._id}
        handleClickNext={handleClickNext}
        handleClickPrev={handleClickPrev}
        index={index}
        handleSelectAnswer={handleSelectAnswer}
        selectedChoiceId={selectedChoiceId}
        setSelectedChoiceId={setSelectedChoiceId}
      />
    );
  }
  return (
    <>
      {questions && questions.length == 0 && <p>Loading..</p>}
      {questions && questions.length <= index && <p>Last Question</p>}
      {questions && questions.length !== 0 && index <= questions.length && (
        <div className="flex flex-col items-center justify-center w-full">
          <h1>Start Quiz</h1>
          {content}
        </div>
      )}
    </>
  );
}

export async function loader({ request, params }) {
  const { quizId } = params;

  const response = await fetch(`${dbUrl}/quiz/${quizId}/start`);
  const quiz = await response.json();

  return { quiz };
}
