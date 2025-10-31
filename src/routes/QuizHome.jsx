import Card from "../ui/Card";
import Tile from "../ui/Tile";
import { NavLink } from "react-router-dom";

export default function QuizHome() {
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
          <li className="h-1/3 flex flex-row gap-4 m-auto">
            <Tile title="React" content="No way" />
            <Tile title="C++" content="No way" />
            <Tile title="Typescript" content="No way" />
            <Tile title="SQl" content="No way" />
          </li>
        </ul>
      </Card>
    </>
  );
}
