import Card from "../ui/Card";
import Tile from "../ui/Tile";
import { NavLink } from "react-router-dom";
import { useEffect, useState } from "react";
import { useLoaderData } from "react-router-dom";

export default function QuizHome() {
  const [quizzes, setQuizzes] = useState();
  const loadedQuizzes = useLoaderData();
  useEffect(() => {
    setQuizzes(loadedQuizzes);
  }, []);

  let content = <p>Loading</p>;
  if (quizzes) {
    // const quizArray = Object.entries(quizzes);

    content = quizzes.map((quiz) => (
      <NavLink to={`/quiz/${quiz._id}`} key={quiz._id}>
        <Tile title={quiz.title} />
      </NavLink>
    ));
  }
  return (
    <>
      <Card title="Quiz Home">
        <ul className="h-8/10 w-full max-w-8/10">
          <li className="h-1/3 m-auto">
            <NavLink to="/quiz/new">
              <Tile title="Create new Quiz" content="Nothing much" />
            </NavLink>
          </li>
          <h2 className="text-2xl text-gray-400 m-6">Start an existing quiz</h2>
          <li className="h-1/3 flex flex-row gap-4 m-auto">{content}</li>
        </ul>
      </Card>
    </>
  );
}

export async function loader({ request, params }) {
  const { courseId } = params;

  if (courseId) {
    const response = await fetch(`http://localhost:3000/:courseId/quiz`);
    const quizzes = await response.json();
    return quizzes;
  } else {
    const response = await fetch(`http://localhost:3000/quiz`);
    const quizzes = await response.json();
    return quizzes;
  }
}
