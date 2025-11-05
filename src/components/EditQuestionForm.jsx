import { useRef } from "react";
import { useNavigate, Form, useParams } from "react-router-dom";
export default function EditQuestionForm({ question }) {
  const formRef = useRef();
  const { quizId } = useParams();
  const Navigate = useNavigate();
  function handleCancel() {
    Navigate(`/quiz/${quizId}`);
  }
  function saveQuestion(e) {
    e.preventDefault();
    const form = formRef.current;
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());
    console.log(data);
  }
  return (
    <Form
      onSubmit={saveQuestion}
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
            defaultValue={question.question}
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
                defaultChecked={question.a.isCorrect}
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
            defaultValue={question.a.content}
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
                defaultChecked={question.b.isCorrect}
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
            defaultValue={question.b.content}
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
                defaultChecked={question.c.isCorrect}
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
            defaultValue={question.c.content}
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
                defaultChecked={question.d.isCorrect}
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
            defaultValue={question.d.content}
          />
        </div>
        <div className="group flex w-full justify-center gap-3 mt-5">
          <button
            className="btn btn-primary btn-lg"
            type="button"
            onClick={handleCancel}
          >
            Cancel
          </button>
          <button className="btn btn-secondary btn-lg">Save question</button>
        </div>
      </div>
    </Form>
  );
}
