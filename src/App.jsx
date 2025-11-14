import "./App.css";
import RootLayout from "./routes/RootLayout";
import HomePage from "./routes/HomePage";
import QuizHome from "./routes/QuizHome";
import NewQuiz from "./routes/NewQuiz";
import ShowQuiz, { loader as showQuizLoader } from "./components/quiz/ShowQuiz";
import QuizDetails, {
  loader as quizDetailsLoader,
} from "./components/quiz/QuizDetails";
import EditQuestion, {
  loader as editQuestionLoader,
} from "./routes/EditQuestion";
import CourseLayout, { loader as coursesLoader } from "./routes/CourseLayout";
import CourseHome from "./components/course/CourseHome";
import AddCourse from "./components/course/AddCourse";
import CourseDetails, {
  loader as courseDetailsLoader,
} from "./components/course/CourseDetails";
import { RouterProvider, createBrowserRouter } from "react-router-dom";
function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <HomePage />,
    },
    {
      path: "/",
      element: <RootLayout />,
      children: [
        // {
        //   path: "/",
        //   element: <HomePage />,
        // },
        // {
        //   path: "/quiz",
        //   element: <QuizHome />,
        // },
        // {
        //   path: "/quiz/new",
        //   element: <NewQuiz />,
        // },
        // {
        //   path: "/quiz/:quizId",
        //   element: <ShowQuiz />,
        //   loader: showQuizLoader,
        // },
        // {
        //   path: "/quiz/:quizId/edit/:questionId",
        //   element: <EditQuestion />,
        //   loader: editQuestionLoader,
        // },
        {
          path: "/course",
          id: "courses",
          element: <CourseLayout />,
          loader: coursesLoader,
          children: [
            {
              path: "/course",
              element: <CourseHome />,
            },
            {
              path: "/course/new",
              element: <AddCourse />,
            },
            {
              path: "/course/:courseId",
              element: <CourseDetails />,
              loader: courseDetailsLoader,
            },
            {
              path: "/course/:courseId/quiz",
              element: <QuizHome />,
            },
            {
              path: "/course/:courseId/quiz/new",
              element: <NewQuiz />,
            },
            {
              path: "/course/:courseId/quiz/:quizId",
              element: <QuizDetails />,
              loader: quizDetailsLoader,
            },
            {
              path: "/course/:courseId/quiz/:quizId/edit/:questionId",
              element: <EditQuestion />,
              loader: editQuestionLoader,
            },
          ],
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
