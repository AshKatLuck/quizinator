import { NavLink } from "react-router-dom";
const DUMMY_COURSELIST = [
  {
    _id: "c1",
    code: "ee101",
    title: "Basic electrical engineering",
    description: "B L Thereja, Chakraborthy",
  },
  {
    _id: "c2",
    code: "ee102",
    title: "Power Systems",
    description: "Basics of PSE",
  },
  {
    _id: "c3",
    code: "ee103",
    title: "Linear Systems analysis",
    description: "Good course",
  },
  {
    _id: "c4",
    code: "ee104",
    title: "Neural networks and Artificial intelligence",
    description: "B L Thereja, Chakraborthy",
  },
];

export default function ShowCourseList({ courses }) {
  return (
    <div>
      <h1 className="text-2xl text-gray-600 text-center mb-4">
        Existing courses
      </h1>
      <table className="flex flex-col w-full border-2 shadow-sm border-blue-100 rounded-sm mb-5">
        <thead>
          <tr className="flex py-2 text-xl text-primary bg-blue-100">
            <th className="w-1/10">#</th>
            <th className="w-7/10">Course Title</th>
            <th className="w-2/10">Course Code</th>
          </tr>
        </thead>
        <tbody>
          {courses.map((course, index) => (
            <tr
              key={course.code}
              className="flex py-1 text-xl text-gray-500 bg-blue-50"
            >
              <td className="w-1/10">{index + 1}</td>
              <td className="w-7/10 text-gray-600 hover:text-blue-400 hover:underline hover:scale-101 active:scale-99 transition:transform duration-50">
                <NavLink to={`/course/${course._id}`}>{course.title}</NavLink>
              </td>
              <td className="w-2/10">{course.code}</td>
            </tr>
          ))}
        </tbody>
        <tfoot className="p-2">
          <tr className="flex justify-center">
            <td className="text-center text-sm text-gray-400">
              *Click to see the course details
            </td>
          </tr>
        </tfoot>
      </table>

      {/* <ul>
        {DUMMY_COURSELIST.map((course) => (
          <NavLink to={`/course/${course._id}`}>
            <li key={course.code}>
              {course.code}:{course.title}
            </li>
          </NavLink>
        ))}
      </ul> */}
    </div>
  );
}
