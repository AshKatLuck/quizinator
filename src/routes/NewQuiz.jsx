import { Form } from "react-router-dom";
export default function NewQuiz() {
  return (
    <>
      <Form className="w-10/12 flex flex-col justify-center items-center gap-2 border-0 border-gray-200 rounded-sm text-center">
        <h1 className="text-3xl text-cyan-700">Create new quiz</h1>
        <div className="flex flex-col gap-1 w-3/4">
          <div className="group flex flex-col w-full mb-5">
            <label className="text-left mb-2 text-xl text-primary">
              Question
            </label>
            <input
              type="text"
              placeholder="Type Question Here"
              className="border-b-2 border-gray-300 focus:outline-none p-1"
            />
          </div>
          <div className="group flex flex-col w-full mb-5">
            <label className="text-left mb-2 text-xl text-secondary">a:</label>
            <input
              type="text"
              placeholder="Type choice a here"
              className="border-b-2 border-gray-300 focus:outline-none p-1"
            />
          </div>
          <div className="group flex flex-col w-full mb-5">
            <label className="text-left mb-2 text-xl text-secondary">b:</label>
            <input
              type="text"
              placeholder="Type choice b here"
              className="border-b-2 border-gray-300 focus:outline-none p-1"
            />
          </div>
          <div className="group flex flex-col w-full mb-5">
            <label className="text-left mb-2 text-xl text-secondary">c:</label>
            <input
              type="text"
              placeholder="Type choice c here"
              className="border-b-2 border-gray-300 focus:outline-none p-1"
            />
          </div>
          <div className="group flex flex-col w-full mb-5">
            <label className="text-left mb-2 text-xl text-secondary">d:</label>
            <input
              type="text"
              placeholder="Type choice d here"
              className="border-b-2 border-gray-300 focus:outline-none p-1"
            />
          </div>
          <div className="group flex w-full justify-center gap-3 mt-5">
            <button className="btn btn-primary btn-lg">
              Save and Go to the next question
            </button>
            <button className="btn btn-secondary btn-lg">
              Finish and View the Quiz
            </button>
          </div>
        </div>
      </Form>
    </>
  );
}
