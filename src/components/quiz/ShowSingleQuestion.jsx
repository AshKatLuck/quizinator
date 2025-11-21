import { useParams } from "react-router-dom";
import { NavLink } from "react-router-dom";
import { IoCheckmarkCircleOutline } from "react-icons/io5";
import EditIcon from "../../assets/icons/EditIcon";
import DeleteIcon from "../../assets/icons/DeleteIcon";
import CorrectIcon from "../../assets/icons/CorrectIcon";
import WrongIcon from "../../assets/icons/WrongIcon";
import UnAttemptedIcon from "../../assets/icons/UnAttemptedIcon";
export default function ShowSingleQuestion({
  question,
  index,
  userChoice,
  isResult,
}) {
  const { quizId } = useParams();
  let icon;
  let answerStatus = null; //0 for unanswered, 1 for right, -1 for wrong
  function getAnswerStatus() {
    let answerStatus;
    console.log({ userChoice });
    if (!userChoice) {
      console.log("null");
      answerStatus = 0;
      return answerStatus;
    }
    question.choices.forEach((choice) => {
      if (choice.isCorrect) {
        console.log({ choice });
        if (choice._id === userChoice) {
          console.log("Correct");
          answerStatus = 1;
          return answerStatus;
        } else {
          console.log("Wrong");
          answerStatus = -1;
          return answerStatus;
        }
      }
    });
    return answerStatus;
  }

  if (isResult) {
    answerStatus = getAnswerStatus();
    console.log({ answerStatus });
    if (answerStatus === 1) {
      icon = <CorrectIcon />;
    } else if (answerStatus === 0) {
      icon = <UnAttemptedIcon />;
    } else if (answerStatus === -1) {
      icon = <WrongIcon />;
    }
  }

  const choices = ["a", "b", "c", "d"];
  return (
    <>
      <div>
        <div className="p-2 bg-gray-400 rounded-sm flex justify-between">
          <div className="w-11/12 flex flex-wrap items-center gap-2">
            <span className="mr-3 font-semibold">{index + 1}.</span>
            <span className="flex-1">{question.question}</span>
          </div>
          {isResult && <span className="">{icon}</span>}
          {!isResult && (
            <>
              <span>
                <NavLink to={`/quiz/${quizId}/edit/${index}`}>
                  <EditIcon />
                </NavLink>
              </span>
              <span>
                <DeleteIcon />
              </span>
            </>
          )}
        </div>
        <ul className="mb-5">
          {choices.map((choice, index) => {
            let highlightClassNames = "";
            let isRightOrWrong = false;
            if (question.choices[index].isCorrect) {
              highlightClassNames = "bg-green-500 text-success-content";
              isRightOrWrong = true;
            }
            if (
              !question.choices[index].isCorrect &&
              userChoice === question.choices[index]._id
            ) {
              highlightClassNames = "bg-red-500 text-success-content";
              isRightOrWrong = true;
            }
            if (!isRightOrWrong) {
              highlightClassNames = "bg-gray-200";
            }

            return (
              <li
                key={choice}
                className={`p-2 border-gray-500 ${highlightClassNames}`}
              >
                {
                  <div>
                    <span>{question.choices[index].content}</span>
                  </div>
                }
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );
}
