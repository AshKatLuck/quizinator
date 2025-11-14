import shuffle from "../../../util/shuffle";
export default function ShowQuestionForQuiz({
  question,
  handleClickNext,
  handleClickPrev,
}) {
  const choices = shuffle(question.choices);
  return (
    <div className="card card-border bg-base-100 w-3/4 h-3/4">
      <div className="card-body h-full flex justify-center items-center">
        <progress
          className="progress w-3/4 h-5"
          value={50}
          max="100"
        ></progress>
        <h2 className="card-title text-accent h-1/10">Question 1:</h2>
        <p className="text-4xl text-gray-600 h-1/10">{question.question}</p>
        <ul className="mt-3 h-5/10">
          <div className="flex flex-col gap-2 justify-center items-center h-full">
            <div className="flex gap-2 w-full h-1/2">
              <li className="inline w-1/2">
                <button className="btn btn-base-300 text-gray-700 btn-lg p-2 w-full h-full text-left">
                  <span className="text-2xl text-gray-700 w-1/10">a: </span>
                  <span className="w-9/10">{choices[0].content}</span>
                </button>
              </li>
              <li className="inline w-1/2">
                <button className="btn btn-base-300 text-gray-700 btn-lg p-2 w-full h-full text-left">
                  <span className="text-2xl text-gray-700 w-1/10">b: </span>
                  <span className="w-9/10">{choices[1].content}</span>
                </button>
              </li>
            </div>
            <div className="flex gap-2 w-full h-1/2">
              <li className="inline w-1/2">
                <button className="btn btn-base-300 text-gray-700 btn-lg p-2 w-full h-full text-left">
                  <span className="text-2xl text-gray-700 w-1/10">c: </span>
                  <span className="w-9/10">{choices[2].content}</span>
                </button>
              </li>
              <li className="inline w-1/2">
                <button className="btn btn-base-300 text-gray-700 btn-lg p-2 w-full h-full text-left">
                  <span className="text-2xl text-gray-700 w-1/10">d: </span>
                  <span className="w-9/10">{choices[3].content}</span>
                </button>
              </li>
            </div>
          </div>
        </ul>
        <div className="card-actions justify-center mt-4">
          <button className="btn btn-primary btn-lg" onClick={handleClickPrev}>
            Prev
          </button>
          <button className="btn btn-primary btn-lg" onClick={handleClickNext}>
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
