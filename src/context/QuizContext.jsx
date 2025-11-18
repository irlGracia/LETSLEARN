import React, { createContext, useState } from 'react';

export const QuizContext = createContext();

export const QuizProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [quizMode, setQuizMode] = useState('multiple'); // or 'write'
  const [userAnswers, setUserAnswers] = useState([]);
  const [results, setResults] = useState(null);

  return (
    <QuizContext.Provider value={{
      user, setUser,
      questions, setQuestions,
      quizMode, setQuizMode,
      userAnswers, setUserAnswers,
      results, setResults
    }}>
      {children}
    </QuizContext.Provider>
  );
};
