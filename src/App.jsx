import "./App.css";
import RootLayout from "./routes/RootLayout";
import HomePage from "./routes/HomePage";
import QuizHome from "./routes/QuizHome";
import NewQuiz from "./routes/NewQuiz";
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
