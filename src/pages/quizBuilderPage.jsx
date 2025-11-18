import React, { useContext, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { QuizContext } from '../context/QuizContext';


export default function QuizBuilderPage() {
  const { questions, setQuestions, quizMode, setQuizMode } = useContext(QuizContext);
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const navigate = useNavigate();
  const { setUser } = useContext(QuizContext);
  

  const handleRefresh = () => {
    setQuestions([]);
  };

  // ✅ Define this BEFORE the JSX
  const addQuestion = () => {
    if (question && answer) {
      setQuestions([...questions, { question, answer, type: quizMode }]);
      setQuestion('');
      setAnswer('');
    }
  };

const answerRef = useRef(null);
const questionRef = useRef(null);

const handleSubmit = (e) => {
  e.preventDefault();

  if (question && !answer) {
    // Only question is filled — move focus to answer input
    answerRef.current?.focus();
    return;
  }

  if (!question && answer) {
    // Only answer is filled — move focus to question input
    questionRef.current?.focus();
    return;
  }

  // Both fields filled — add question
  addQuestion();
};

  const handleLogout = () => {
    setUser(null);
    navigate('/');
  };

  return (
    <div className="videoContainer">
      <video muted autoPlay loop src="./page2.mp4"></video>
      <div className="QuizContainer">
        <h2>Create Your Quiz</h2>

        {/* ✅ Now this works because addQuestion is already defined */}
       <form className="quizInputs" onSubmit={handleSubmit}>
  <input
    ref={questionRef}
    placeholder="Question"
    value={question}
    onChange={e => setQuestion(e.target.value)}
  />
  <input
    ref={answerRef}
    placeholder="Answer"
    value={answer}
    onChange={e => setAnswer(e.target.value)}
  />
  <button type="submit" className="addQuestionsButton">Add Question</button>
</form>

        <div className="quizMode">
        <label>
          <input type="radio" value="multiple" checked={quizMode === 'multiple'} onChange={() => setQuizMode('multiple')} />
          Multiple Choice
        </label>
        <label>
          <input type="radio" value="write" checked={quizMode === 'write'} onChange={() => setQuizMode('write')} />
          Write-In
        </label>
      </div>
      <div className="quizButtons1">
      <button  type='submit' className='startTestButton' onClick={() => navigate('/test')}>Start Test</button>
      </div>
      <div className="quizButtons2">
        <button className='refreshButton' onClick={handleRefresh}> Refresh Quiz</button>
      <button className='logOutButton' onClick={handleLogout}>Log Out</button>
      </div>
      </div>
    </div>
  );
}





