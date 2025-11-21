import "./App.css";
import RootLayout from "./routes/RootLayout";
import HomePage from "./routes/HomePage";
import QuizHome, { loader as quizLoader } from "./routes/QuizHome";
import NewQuiz from "./routes/NewQuiz";
import ShowQuiz, { loader as showQuizLoader } from "./components/quiz/ShowQuiz";
import QuizDetails from "./components/quiz/QuizDetails";
import EditQuestion, {
  loader as editQuestionLoader,
} from "./routes/EditQuestion";
import CourseLayout, { loader as coursesLoader } from "./routes/CourseLayout";
import CourseHome from "./components/course/CourseHome";
import AddCourse from "./components/course/AddCourse";
import CourseDetails, {
  loader as courseDetailsLoader,
} from "./components/course/CourseDetails";
import StartQuiz, {
  loader as startQuizLoader,
} from "./components/quiz/StartQuiz";
import { RouterProvider, createBrowserRouter } from "react-router-dom";
import { CurrentQuizProvider } from "./components/shop/CurrentQuizContext";
import QuizResults from "./routes/QuizResults";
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
        {
          path: "/quiz",
          element: <QuizHome />,
          loader: quizLoader,
        },
        {
          path: "/quiz/:quizId",
          element: <ShowQuiz />,
          loader: showQuizLoader,
        },
        {
          path: "/quiz/:quizId/start",
          element: <StartQuiz />,
          loader: startQuizLoader,
        },
        {
          path: "/quiz/:quizId/results",
          element: <QuizResults />,
        },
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
      <CurrentQuizProvider>
        <RouterProvider router={router}></RouterProvider>
      </CurrentQuizProvider>
    </>
  );
}

export default App;
