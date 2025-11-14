import { useLoaderData } from "react-router-dom";
import QuizDetails from "./QuizDetails";
export default function ShowQuiz() {
  const quiz = useLoaderData();

  return <QuizDetails quiz={quiz} />;
}
export async function loader({ request, params }) {
  const { quizId } = params;
  const response = await fetch(`http://localhost:3000/quiz/${quizId}`);
  const quiz = await response.json();
  return quiz;
}
