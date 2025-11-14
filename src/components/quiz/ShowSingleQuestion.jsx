import { useParams } from "react-router-dom";
import { NavLink } from "react-router-dom";
export default function ShowSingleQuestion({ question, index }) {
  const { quizId } = useParams();
  const choices = ["a", "b", "c", "d"];
  return (
    <>
      <div>
        <div className="p-2 bg-gray-400 rounded-sm flex justify-between">
          <div className="w-11/12">
            <span className="mr-3">{index + 1}.</span>
            <span className="">{question.question}</span>
          </div>

          <span>
            <NavLink to={`/quiz/${quizId}/edit/${index}`}>
              <svg
                className="w-6 h-6 text-gray-100 dark:text-white hover:scale-110 active:scale-95"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                fill="none"
                viewBox="0 0 24 24"
              >
                <path
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="m14.304 4.844 2.852 2.852M7 7H4a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1v-4.5m2.409-9.91a2.017 2.017 0 0 1 0 2.853l-6.844 6.844L8 14l.713-3.565 6.844-6.844a2.015 2.015 0 0 1 2.852 0Z"
                />
              </svg>
            </NavLink>
          </span>
          <span>
            <svg
              className="w-[24px] h-[24px] text-gray-100 dark:text-white hover:scale-110 active:scale-95"
              aria-hidden="true"
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              fill="none"
              viewBox="0 0 24 24"
            >
              <path
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.8"
                d="M5 7h14m-9 3v8m4-8v8M10 3h4a1 1 0 0 1 1 1v3H9V4a1 1 0 0 1 1-1ZM6 7h12v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V7Z"
              />
            </svg>
          </span>
        </div>
        <ul className="mb-5">
          {choices.map((choice, index) => (
            <li
              key={choice}
              className={`p-2 border-gray-500 ${
                question.choices[index].isCorrect
                  ? "bg-green-500 text-success-content"
                  : "bg-gray-200"
              }`}
            >
              {question.choices[index].content}
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
