import { NavLink } from "react-router-dom";
export default function ShowQuizList({ quizzes }) {
  return (
    <div className="w-full">
      {/* <h1 className="text-2xl text-gray-600 text-center mb-4">
        Existing Quizzes
      </h1> */}
      <table className="flex flex-col w-full border-2  border-blue-100 rounded-sm">
        <thead className="w-full">
          <tr className="flex py-2 text-xl text-primary bg-blue-100 w-full text-left px-6">
            <th className="w-1/10">#</th>
            <th className="w-7/10">Quiz Title</th>
            <th className="w-2/10">Date Created</th>
          </tr>
        </thead>
        <tbody className="w-full">
          {quizzes.map((quiz, index) => {
            const date = new Date(quiz.dateCreated);
            const formattedDate = date.toLocaleDateString("en-US");
            return (
              <tr
                key={quiz._id}
                className="flex py-1 text-xl text-gray-500 bg-blue-50 w-full text-left px-6"
              >
                <td className="w-1/10">{index + 1}</td>
                <td className="w-7/10 text-gray-600 hover:text-blue-400 hover:underline hover:scale-101 active:scale-99 transition:transform duration-50">
                  <NavLink to={`/course/${quiz.courseId}/quiz/${quiz._id}`}>
                    {quiz.title}
                  </NavLink>
                </td>
                <td className="w-2/10">{formattedDate}</td>
              </tr>
            );
          })}
        </tbody>
        <tfoot className="p-2">
          <tr className="flex justify-center">
            <td className="text-center text-sm text-gray-400">
              *Click to see the quiz details
            </td>
          </tr>
        </tfoot>
      </table>
    </div>
  );
}
