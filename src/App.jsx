import "./App.css";
import RootLayout from "./routes/RootLayout";
import HomePage from "./routes/HomePage";
import QuizHome from "./routes/QuizHome";
import NewQuiz from "./routes/NewQuiz";
import ShowQuiz, { loader as showQuizLoader } from "./components/quiz/ShowQuiz";
import EditQuestion, {
  loader as editQuestionLoader,
} from "./routes/EditQuestion";
import CourseHome from "./routes/CourseHome";
import AddCourse from "./components/course/AddCourse";

import { RouterProvider, createBrowserRouter } from "react-router-dom";
function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <RootLayout />,
      children: [
        {
          path: "/",
          element: <HomePage />,
        },
        {
          path: "/quiz",
          element: <QuizHome />,
        },
        {
          path: "/quiz/new",
          element: <NewQuiz />,
        },
        {
          path: "/quiz/:quizId",
          element: <ShowQuiz />,
          loader: showQuizLoader,
        },
        {
          path: "/quiz/:quizId/edit/:questionId",
          element: <EditQuestion />,
          loader: editQuestionLoader,
        },
        {
          path: "/course",
          element: <CourseHome />,
        },
        {
          path: "/course/new",
          element: <AddCourse />,
        },
      ],
    },
  ]);
  return (
    <>
      <RouterProvider router={router}></RouterProvider>
    </>
  );
}

export default App;
