import { createContext, useReducer } from "react";

//create context
export const CurrentQuizContext = createContext({
  currentQuizWithUserAnswers: [],
  addUserAnswerToQuiz: (questionId, userAnswerId) => {},
  modifyUserAnswerToQuiz: ({ questionId, userAnswerId }) => {},
  deleteUserAnswerToQuiz: ({ questionId }) => {},
});

function currentQuizReducer(state, action) {
  if (action.type === "ADD_ANSWER") {
    const newAnswer = {
      questionId: action.payload.questionId,
      choiceId: action.payload.choiceId,
    };
    const currentQuizWithUserAnswers = [...state.currentQuizWithUserAnswers];
    const exists = currentQuizWithUserAnswers.find(
      (qna) => qna.questionId === newAnswer.questionId
    );
    // console.log({ exists });
    let newQuizWithUserAnswers = null;
    if (exists) {
      newQuizWithUserAnswers = currentQuizWithUserAnswers.map((qna) => {
        if (qna.questionId === newAnswer.questionId) {
          return newAnswer;
        } else {
          return qna;
        }
      });
    } else {
      newQuizWithUserAnswers = [...currentQuizWithUserAnswers, newAnswer];
    }

    // console.log({ currentQuizWithUserAnswers });

    return {
      ...state,
      currentQuizWithUserAnswers: [...newQuizWithUserAnswers],
    };
  } else if (action.type == "MODIFY_ANSWER") {
    console.log("MODIFY ANSWER DISPATCHED");
    console.log(action.payload.questionId);
  } else if (action.type == "DELETE_ANSWER") {
    console.log("DELETE ANSWER DISPATCHED");
    console.log(action.payload.questionId);
  }
}
const initialValue = {
  currentQuizWithUserAnswers: [],
  addUserAnswerToQuiz: ({ questionId, userAnswerId }) => {},
  modifyUserAnswerToQuiz: ({ questionId, userAnswerId }) => {},
  deleteUserAnswerToQUiz: ({ questionId }) => {},
};
export const CurrentQuizProvider = ({ children }) => {
  const [currentQuizState, setCurrentQuizDispatch] = useReducer(
    currentQuizReducer,
    initialValue
  );

  function addUserAnswerToQuiz(questionId, choiceId) {
    // console.log("In add user");
    // console.log({ questionId }, { choiceId });
    setCurrentQuizDispatch({
      type: "ADD_ANSWER",
      payload: {
        questionId: questionId,
        choiceId: choiceId,
      },
    });
  }
  function modifyUserAnswerToQuiz(questionId, choiceId) {
    setCurrentQuizDispatch({
      type: "MODIFY_ANSWER",
      payload: {
        questionId: questionId,
        choiceId: choiceId,
      },
    });
  }
  function deleteUserAnswerToQuiz(questionId) {
    setCurrentQuizDispatch({
      type: "DELETE_ANSWER",
      payload: {
        questionId: questionId,
      },
    });
  }
  const contextValue = {
    currentQuizWithUserAnswers: currentQuizState.currentQuizWithUserAnswers,
    addUserAnswerToQuiz,
    modifyUserAnswerToQuiz,
    deleteUserAnswerToQuiz,
  };
  return (
    <CurrentQuizContext.Provider value={contextValue}>
      {children}
    </CurrentQuizContext.Provider>
  );
};
