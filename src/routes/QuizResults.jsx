const dbUrl = import.meta.env.VITE_DB_URL;
import { useContext, useEffect, useState } from "react";
import { CurrentQuizContext } from "../components/shop/CurrentQuizContext";
import { useParams } from "react-router-dom";
import QuizResultsDetails from "../components/quiz/QuizResultsDetails";
import QuizResultsScore from "../components/quiz/QuizResultsScore";
export default function QuizResults() {
  const { currentQuizWithUserAnswers } = useContext(CurrentQuizContext);
  const { quizId } = useParams();
  let totalQuestions;
  let progressValue;
  const initialQuizResults = {
    correct: 0,
    wrong: 0,
    unAttempted: 0,
  };
  const [quizResults, setQuizResults] = useState(initialQuizResults);
  const [quizWithAnswersAndUserAnswers, setQuizWithAnswersAndUserAnswers] =
    useState([]);
  const submitObject = {
    quizId: quizId,
    quizAnswers: [...currentQuizWithUserAnswers],
  };
  //   console.log({ currentQuizWithUserAnswers });
  function calculateScore(result) {
    let correct = 0;
    let wrong = 0;
    let unAttempted = 0;

    result.forEach((r) => {
      const correctChoice = r.choices.find(
        (choice) => choice.isCorrect === true
      );
      if (r.userChoice === null) {
        unAttempted++;
      } else if (r.userChoice === correctChoice._id) {
        console.log("Correct choice:", r.userChoice, correctChoice._id);
        correct++;
      } else if (r.userChoice !== correctChoice._id) {
        console.log("Wrong choice:", r.userChoice, correctChoice._id);
        wrong++;
      }
    });
    setQuizResults({
      correct: correct,
      wrong: wrong,
      unAttempted: unAttempted,
    });
  }

  async function submitQuizAnswers() {
    if (currentQuizWithUserAnswers.length !== 0) {
      const response = await fetch(`${dbUrl}/quiz/${quizId}/submit`, {
        method: "POST",
        body: JSON.stringify(submitObject),
        headers: {
          "Content-Type": "application/json",
        },
      });
      const result = await response.json();
      setQuizWithAnswersAndUserAnswers(result);
      //   console.log({ result });
      calculateScore(result);
    }
  }
  useEffect(() => {
    submitQuizAnswers();
  }, []);

  let content = (
    <div className="w-3/4">
      <p>Calculating Score....</p>
    </div>
  );

  if (
    !(
      quizResults.correct === 0 &&
      quizResults.wrong === 0 &&
      quizResults.unAttempted === 0
    )
  ) {
    totalQuestions = currentQuizWithUserAnswers.length;
    progressValue = Math.floor((quizResults.correct * 100) / totalQuestions);
    console.log({ quizResults });
    content = (
      <>
        <div className="container border-2 border-gray-200 rounded-sm text-left pl-5 p-5 flex flex-col items-center">
          <h1 className="text-3xl text-center text-gray-600 flex-1 mb-5">
            Quiz Results:
          </h1>
          <div className="w-1/2 flex flex-col">
            <div className="flex justify-between mx-5">
              <span className="text-2xl text-gray-700">Correct:</span>
              <span className="text-2xl font-semibold text-success">
                {quizResults.correct ? quizResults.correct : 0}
              </span>
            </div>
            <div className="flex justify-between mx-5">
              <span className="text-2xl text-gray-700">Incorrect:</span>
              <span className="text-2xl font-semibold text-error">
                {quizResults.wrong ? quizResults.wrong : 0}
              </span>
            </div>
            <div className="flex justify-between mx-5">
              <span className="text-2xl text-gray-700">Unattempted:</span>
              <span className="text-2xl font-semibold text-primary">
                {quizResults.unAttempted ? quizResults.unAttempted : 0}
              </span>
            </div>
          </div>
          <div className="w-full flex justify-center my-5">
            <progress
              className="progress w-3/4 h-5 bg-blue-150 text-primary"
              value={progressValue}
              max="100"
            ></progress>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <div className="flex flex-col gap-2 w-full items-center">
        <div className="w-3/4">{content}</div>

        {quizWithAnswersAndUserAnswers.length !== 0 && (
          <div className="w-3/4">
            <QuizResultsDetails quiz={quizWithAnswersAndUserAnswers} />
          </div>
        )}
      </div>
    </>
  );
}
