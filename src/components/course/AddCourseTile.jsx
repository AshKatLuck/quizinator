import Tile from "../../ui/Tile";
import { NavLink } from "react-router-dom";
export default function AddCourseTile() {
  return (
    <>
      <NavLink to={`/course/new`}>
        <Tile title="Add Course" />
      </NavLink>
    </>
  );
}
