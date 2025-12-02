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
import { AuthProvider } from "./components/shop/AuthContext";
import Login, { action as loginAction } from "./components/auth/Login";
import Register, { action as registerAction } from "./components/auth/Register";
import ErrorPage from "./components/ErrorPage";
function App() {
  const router = createBrowserRouter([
    // {
    //   path: "/",
    //   element: <Login />,
    //   // errorElement: <ErrorPage />,
    // },
    {
      path: "/auth/login",
      element: <Login />,
      errorElement: <ErrorPage />,
      action: loginAction,
    },
    {
      path: "/auth/register",
      element: <Register />,
      errorElement: <ErrorPage />,
      action: registerAction,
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
      <AuthProvider>
        <CurrentQuizProvider>
          <RouterProvider router={router}></RouterProvider>
        </CurrentQuizProvider>
      </AuthProvider>
    </>
  );
}

export default App;
