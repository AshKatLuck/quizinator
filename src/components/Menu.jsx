import { NavLink } from "react-router-dom";
export default function Menu() {
  return (
    <ul className="menu bg-base-200 w-56 h-screen flex justify-start text-lg text-gray-600 gap-5">
      <li>
        <a>Course</a>
      </li>
      <li>
        <a>Students</a>
      </li>
      <li>
        <NavLink to="/quiz" className="menu-active">
          Quiz
        </NavLink>
        {/* <a className="menu-active">Quiz</a> */}
      </li>
      <li>
        <a>Results</a>
      </li>
    </ul>
  );
}
