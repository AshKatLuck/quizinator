import Card from "../ui/Card";
import Tile from "../ui/Tile";
import { NavLink } from "react-router-dom";
import { useEffect, useState } from "react";

export default function QuizHome() {
  const [quizzes, setQuizzes] = useState();
  async function fetchData() {
    const response = await fetch(
      "https://quizinator-a11d8-default-rtdb.firebaseio.com/quizzes.json"
    );
    const result = await response.json();
    setQuizzes(result);
  }
  useEffect(() => {
    fetchData();
  }, []);

  let content = <p>Loading</p>;
  if (quizzes) {
    const quizArray = Object.entries(quizzes);

    content = quizArray.map((quiz) => (
      <NavLink to={`/quiz/${quiz[0]}`} key={quiz[1].quizName}>
        <Tile title={quiz[1].quizName} />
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
    const courses = await response.json();
    return courses;
  } else {
    const response = await fetch(`http://localhost:3000/quiz`);
    const courses = await response.json();
    return courses;
  }
}
