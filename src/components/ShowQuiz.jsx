import { useParams } from "react-router-dom";
export default function ShowQuiz() {
  const { quizId } = useParams();
  return <h1>{quizId}</h1>;
}
