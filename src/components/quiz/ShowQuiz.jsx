import { useLoaderData } from "react-router-dom";
import QuizDetails from "./QuizDetails";
export default function ShowQuiz() {
  const quiz = useLoaderData();
  // console.log(quiz);
  return <QuizDetails quiz={quiz} />;
}
export async function loader({ request, params }) {
  const { quizId } = params;
  const response = await fetch(
    "https://quizinator-a11d8-default-rtdb.firebaseio.com/quizzes.json"
  );
  const quizzes = await response.json();
  const quizzesArray = Object.entries(quizzes);
  for (let quiz of quizzesArray) {
    if (quiz[0] === quizId) {
      return quiz[1];
    }
  }
}
