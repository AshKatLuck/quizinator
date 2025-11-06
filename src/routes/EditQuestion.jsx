import { useLoaderData } from "react-router-dom";
import EditQuestionForm from "../components/quiz/EditQuestionForm";
export default function EditQuestion() {
  const question = useLoaderData();
  return (
    <>
      <EditQuestionForm question={question} />
    </>
  );
}
export async function loader({ request, params }) {
  const { quizId, questionId } = params;
  const response = await fetch(
    "https://quizinator-a11d8-default-rtdb.firebaseio.com/quizzes.json"
  );
  const quizzes = await response.json();
  const quizzesArray = Object.entries(quizzes);
  for (let quiz of quizzesArray) {
    if (quiz[0] === quizId) {
      return quiz[1].questions[questionId];
    }
  }
}
