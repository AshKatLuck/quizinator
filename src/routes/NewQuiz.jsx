import { Form, useNavigate, useParams } from "react-router-dom";
import { useState, useRef } from "react";
import NewQuizForm from "../components/quiz/NewQuizForm";
export default function NewQuiz() {
  const [quiz, setQuiz] = useState({});
  const [showAddQuestionForm, setShowAddQuestionForm] = useState(false);
  const formRef = useRef();
  const Navigate = useNavigate();
  const { courseId } = useParams();

  function addQuizDetails(quiz) {
    setQuiz({ ...quiz });
    setShowAddQuestionForm(true);
  }

  async function saveToDb(updatedQuiz) {
    // console.log(quiz);
    const response = await fetch("http://localhost:3000/quiz", {
      method: "POST",
      body: JSON.stringify(updatedQuiz),
      headers: {
        "Content-Type": "application/json",
      },
    });
    console.log(JSON.stringify(updatedQuiz));
    console.log({ response });
    console.log(response.status);
    if (response.status == 200) {
      Navigate(`/course/${courseId}`);
    } else {
      //Error Handling
      console.error("Could not submit the quiz");
    }
  }
  function saveCurrentQuestion() {
    let choices = [];
    const form = formRef.current;
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());
    const newQuestion = {
      question: data.question,
      choices: [
        {
          content: data.a.trim().length === 0 ? null : data.a,
          isCorrect: data.aCheckbox ? true : false,
        },
        {
          content: data.b.trim().length === 0 ? null : data.b,
          isCorrect: data.bCheckbox ? true : false,
        },
        {
          content: data.c.trim().length === 0 ? null : data.c,
          isCorrect: data.cCheckbox ? true : false,
        },
        {
          content: data.d.trim().length === 0 ? null : data.d,
          isCorrect: data.dCheckbox ? true : false,
        },
      ],
    };
    formRef.current.reset();
    const updatedQuiz = quiz.questions
      ? { ...quiz, questions: [...quiz.questions, newQuestion] }
      : { ...quiz, questions: [newQuestion] };
    setQuiz(updatedQuiz);
    return updatedQuiz;
  }
  function saveQuestion(e) {
    e.preventDefault();
    saveCurrentQuestion();
  }
  function finishQuiz(e) {
    e.preventDefault();
    const updatedQuiz = saveCurrentQuestion();
    console.log("from finish quiz", updatedQuiz);
    //submit to db
    saveToDb(updatedQuiz);
  }
  if (quiz.questions) {
    let content = quiz.questions.map((question) => {
      return (
        <div>
          <h2>{question.question}</h2>
          {question.choices.map((choice) => (
            <p>{choice.content}</p>
          ))}
          {/* <p>{question.choice[0].content}</p>
          <p>{question.b.content}</p>
          <p>{question.c.content}</p>
          <p>{question.d.content}</p> */}
        </div>
      );
    });
  }

  return (
    <>
      {!showAddQuestionForm && <NewQuizForm addQuizDetails={addQuizDetails} />}
      {showAddQuestionForm && (
        <Form
          onSubmit={finishQuiz}
          ref={formRef}
          className="w-10/12 flex flex-col justify-center items-center gap-2 border-0 border-gray-200 rounded-sm text-center"
        >
          <h1 className="text-3xl text-cyan-700">Create new quiz</h1>
          <div className="flex flex-col gap-1 w-3/4">
            <div className="group flex flex-col w-full mb-5">
              <label className="text-left mb-2 text-xl text-primary">
                Question
              </label>
              <input
                type="text"
                placeholder="Type Question Here"
                className="border-b-3 border-blue-300 focus:outline-none p-1"
                name="question"
                id="question"
              />
            </div>
            <div className="group flex flex-col w-full mb-5">
              <div className="flex">
                <label className="text-left mb-2 text-xl text-secondary w-10/12">
                  a:
                </label>
                <label className="label flex items-center gap-2 w-2/12">
                  <input
                    type="checkbox"
                    name="aCheckbox"
                    className="checkbox peer border-red-400 bg-red-400 checked:border-green-500 checked:bg-green-400 checked:text-green-800"
                  />

                  <span className="text-red-400 peer-checked:text-red-600 peer-checked:hidden transition-opacity duration-300 ease-in-out">
                    Unchosen
                  </span>
                  <span className="hidden text-gray-600 peer-checked:text-green-600 peer-checked:inline transition-opacity duration-300 ease-in-out">
                    Correct
                  </span>
                </label>
              </div>

              <input
                type="text"
                placeholder="Type choice a here"
                className="border-b-2 border-gray-300 focus:outline-none p-1"
                name="a"
                id="a"
              />
            </div>
            <div className="group flex flex-col w-full mb-5">
              <div className="flex">
                <label className="text-left mb-2 text-xl text-secondary w-10/12">
                  b:
                </label>
                <label className="label flex items-center gap-2 w-2/12">
                  <input
                    type="checkbox"
                    name="bCheckbox"
                    className="checkbox peer border-red-400 bg-red-400 checked:border-green-500 checked:bg-green-400 checked:text-green-800"
                  />

                  <span className="text-red-400 peer-checked:text-red-600 peer-checked:hidden transition-opacity duration-300 ease-in-out">
                    Unchosen
                  </span>
                  <span className="hidden text-gray-600 peer-checked:text-green-600 peer-checked:inline transition-opacity duration-300 ease-in-out">
                    Correct
                  </span>
                </label>
              </div>
              <input
                type="text"
                placeholder="Type choice b here"
                className="border-b-2 border-gray-300 focus:outline-none p-1"
                id="b"
                name="b"
              />
            </div>
            <div className="group flex flex-col w-full mb-5">
              <div className="flex">
                <label className="text-left mb-2 text-xl text-secondary w-10/12">
                  c:
                </label>
                <label className="label flex items-center gap-2 w-2/12">
                  <input
                    type="checkbox"
                    name="cCheckbox"
                    className="checkbox peer border-red-400 bg-red-400 checked:border-green-500 checked:bg-green-400 checked:text-green-800"
                  />

                  <span className="text-red-400 peer-checked:text-red-600 peer-checked:hidden transition-opacity duration-300 ease-in-out">
                    Unchosen
                  </span>
                  <span className="hidden text-gray-600 peer-checked:text-green-600 peer-checked:inline transition-opacity duration-300 ease-in-out">
                    Correct
                  </span>
                </label>
              </div>
              <input
                type="text"
                placeholder="Type choice c here"
                className="border-b-2 border-gray-300 focus:outline-none p-1"
                name="c"
                id="c"
              />
            </div>
            <div className="group flex flex-col w-full mb-5">
              <div className="flex">
                <label className="text-left mb-2 text-xl text-secondary w-10/12">
                  d:
                </label>
                <label className="label flex items-center gap-2 w-2/12">
                  <input
                    type="checkbox"
                    name="dCheckbox"
                    className="checkbox peer border-red-400 bg-red-400 checked:border-green-500 checked:bg-green-400 checked:text-green-800"
                  />

                  <span className="text-red-400 peer-checked:text-red-600 peer-checked:hidden transition-opacity duration-300 ease-in-out">
                    Unchosen
                  </span>
                  <span className="hidden text-gray-600 peer-checked:text-green-600 peer-checked:inline transition-opacity duration-300 ease-in-out">
                    Correct
                  </span>
                </label>
              </div>
              <input
                type="text"
                placeholder="Type choice d here"
                className="border-b-2 border-gray-300 focus:outline-none p-1"
                name="d"
                id="d"
              />
            </div>
            <div className="group flex w-full justify-center gap-3 mt-5">
              <button
                className="btn btn-primary btn-lg"
                type="button"
                onClick={saveQuestion}
              >
                Save and Go to the next question
              </button>
              <button className="btn btn-secondary btn-lg">
                Finish and View the Quiz
              </button>
            </div>
          </div>
        </Form>
      )}
      {/* <div>
        <h1>Quiz questions</h1>
        {content}
      </div> */}
    </>
  );
}
