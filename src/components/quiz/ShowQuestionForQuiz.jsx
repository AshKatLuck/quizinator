import shuffle from "../../../util/shuffle";
import { useEffect, useState } from "react";
import ChoiceButton from "../../ui/ChoiceButton";

export default function ShowQuestionForQuiz({
  question,
  handleClickNext,
  handleClickPrev,
  setSelectedChoiceId,
  selectedChoiceId,
  index,
  totalQuestions,
}) {
  const [choices, setChoices] = useState(null);
  useEffect(() => {
    setChoices(shuffle(question.choices));
  }, [question]);
  // const choices = shuffle(question.choices);
  function handleClickAnswer(event) {
    event.preventDefault();
    const selectedChoice = event.currentTarget.id;

    // event.currentTarget.className += "menu-active";
    let choiceId;
    switch (selectedChoice) {
      case "choice0":
        choiceId = choices[0].choiceId;
        break;
      case "choice1":
        choiceId = choices[1].choiceId;
        break;
      case "choice2":
        choiceId = choices[2].choiceId;
        break;
      case "choice3":
        choiceId = choices[3].choiceId;
        break;
      default:
        choiceId = null;
        break;
    }
    setSelectedChoiceId(choiceId);
    // handleSelectAnswer(questionId, choiceId);
  }

  const choicesArray = ["a", "b", "c", "d"];
  return (
    <>
      {choices !== null && (
        <div className="card card-border bg-base-100 w-3/4 h-3/4">
          <div className="card-body h-full flex justify-center items-center w-full">
            <progress
              className="progress w-3/4 h-5 bg-blue-150 text-primary"
              value={50}
              max="100"
            ></progress>
            <h2 className="card-title text-accent h-1/10">
              Question {index + 1}:
            </h2>
            <div className="w-full">
              <p className="text-4xl text-gray-600 h-1/10">
                {question.question}
              </p>
              <ul className="mt-3 h-5/10 w-full">
                <div className="flex flex-col gap-2 justify-center items-center h-full w-full">
                  {/* <div className="flex gap-2 w-full h-1/2"> */}
                  <div className="grid grid-cols-2 gap-4 w-3/4">
                    {choicesArray.map((c, i) => {
                      // console.log({ c }, { i });
                      const ind = Number(i);
                      const isSelected =
                        choices[ind].choiceId === selectedChoiceId;

                      return (
                        <div
                          className="w-full px-4 py-2 "
                          key={choices[ind].choiceId}
                        >
                          <ChoiceButton
                            className={`btn btn-base-300 text-gray-700 btn-lg p-2 w-full h-full text-left ${
                              isSelected ? "bg-primary text-green-50" : ""
                            }`}
                            id={`choice${i}`}
                            key={choices[ind].choiceId}
                            onClick={handleClickAnswer}
                            number={c}
                            content={choices[ind].content}
                            isSelected={isSelected}
                          ></ChoiceButton>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </ul>
            </div>

            <div className="card-actions justify-center mt-4">
              <button
                className="btn btn-primary btn-lg"
                onClick={handleClickPrev}
                disabled={index === 0}
              >
                Prev
              </button>
              <button
                className="btn btn-primary btn-lg"
                onClick={handleClickNext}
                disabled={index === totalQuestions - 1}
              >
                Next
              </button>
            </div>
            <div className="justify-center mt-4">
              <button
                className="btn btn-secondary btn-lg"
                onClick={handleClickNext}
                disabled={index !== totalQuestions - 1}
              >
                Finish Quiz
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

//old return
//............
// return (
//     <>
//       {choices && (
//         <div className="card card-border bg-base-100 w-3/4 h-3/4">
//           <div className="card-body h-full flex justify-center items-center">
//             <progress
//               className="progress w-3/4 h-5"
//               value={50}
//               max="100"
//             ></progress>
//             <h2 className="card-title text-accent h-1/10">
//               Question {index + 1}:
//             </h2>
//             <p className="text-4xl text-gray-600 h-1/10">{question.question}</p>
//             <ul className="mt-3 h-5/10">
//               <div className="flex flex-col gap-2 justify-center items-center h-full">
//                 <div className="flex gap-2 w-full h-1/2">
//                   <li className="inline w-1/2">
//                     <button
//                       className="btn btn-base-300 text-gray-700 btn-lg p-2 w-full h-full text-left"
//                       id="choice0"
//                       onClick={handleClickAnswer}
//                     >
//                       <span className="text-2xl text-gray-700 w-1/10">a: </span>
//                       <span className="w-9/10">{choices[0].content}</span>
//                     </button>
//                   </li>
//                   <li className="inline w-1/2">
//                     <button
//                       className="btn btn-base-300 text-gray-700 btn-lg p-2 w-full h-full text-left"
//                       onClick={handleClickAnswer}
//                       id="choice1"
//                     >
//                       <span className="text-2xl text-gray-700 w-1/10">b: </span>
//                       <span className="w-9/10">{choices[1].content}</span>
//                     </button>
//                   </li>
//                 </div>
//                 <div className="flex gap-2 w-full h-1/2">
//                   <li className="inline w-1/2">
//                     <button
//                       className="btn btn-base-300 text-gray-700 btn-lg p-2 w-full h-full text-left"
//                       onClick={handleClickAnswer}
//                       id="choice2"
//                     >
//                       <span className="text-2xl text-gray-700 w-1/10">c: </span>
//                       <span className="w-9/10">{choices[2].content}</span>
//                     </button>
//                   </li>
//                   <li className="inline w-1/2">
//                     <button
//                       className="btn btn-base-300 text-gray-700 btn-lg p-2 w-full h-full text-left"
//                       onClick={handleClickAnswer}
//                       id="choice3"
//                     >
//                       <span className="text-2xl text-gray-700 w-1/10">d: </span>
//                       <span className="w-9/10">{choices[3].content}</span>
//                     </button>
//                   </li>
//                 </div>
//               </div>
//             </ul>
//             <div className="card-actions justify-center mt-4">
//               <button
//                 className="btn btn-primary btn-lg"
//                 onClick={handleClickPrev}
//                 disabled={index === 0}
//               >
//                 Prev
//               </button>
//               <button
//                 className="btn btn-primary btn-lg"
//                 onClick={handleClickNext}
//               >
//                 Next
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </>
//   );
