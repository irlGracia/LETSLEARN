import React, { useContext, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { QuizContext } from '../context/QuizContext';


function generateMultipleChoice(correctAnswer) {
  const wrongAnswers = ['Option A', 'Option B', 'Option C']; // Replace with smarter logic later
  const choices = [...wrongAnswers, correctAnswer];
  return choices.sort(() => Math.random() - 0.5);
}


export default function TestPage() {
  const { questions, setUserAnswers, setResults } = useContext(QuizContext);
  const [answers, setAnswers] = useState({});
  const [currentIndex, setCurrentIndex] = useState(0);
  const navigate = useNavigate();

  // Safety check: if questions are missing or index is out of bounds
  if (!questions || questions.length === 0 || !questions[currentIndex]) {
    return (
      <div className="container">
        <h2>No questions available</h2>
        <p>Please go back and create a quiz first.</p>
        <button onClick={() => navigate('/builder')}>Go to Quiz Builder</button>
      </div>
    );
  }

  const currentQuestion = questions[currentIndex];

  const goNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const goPrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };


  const handleSubmit = () => {
    let correct = 0;

    questions.forEach((q, i) => {
      const userAnswer = answers[i]?.trim().toLowerCase();
      const correctAnswer = q.answer.trim().toLowerCase();
      if (userAnswer === correctAnswer) {
        correct++;
      }
    });

    setUserAnswers(answers);
    setResults({ correct, incorrect: questions.length - correct });
    navigate('/results');
  };

  // ✅ This is the missing return statement
  return (
    <div className="videoContainer">
    <div className="testContainer">
      <div className="testCounter">
        <h2>{currentIndex + 1} / {questions.length}</h2>
      </div>
      <p className='currentQuestion'>{currentQuestion.question}</p>

      {currentQuestion.type === 'write' ? (
        <input
          type="text"
          value={answers[currentIndex] || ''}
          onChange={e => setAnswers({ ...answers, [currentIndex]: e.target.value })}
        />
      ) : (
        generateMultipleChoice(currentQuestion.answer).map((opt, idx) => (
          <label key={idx}>
            <input
              type="radio"
              name={`q${currentIndex}`}
              value={opt}
              checked={answers[currentIndex] === opt}
              onChange={() => setAnswers({ ...answers, [currentIndex]: opt })}
            />
            {opt}
          </label>
        ))
      )}

      <div className="testButtons">
        <button className='navTestButtons' onClick={goPrev} disabled={currentIndex === 0}>Previous</button>
        {currentIndex < questions.length - 1 ? (
          <button className='navTestButtons' onClick={goNext}>Next</button>
        ) : (
          <button className='completeButton' onClick={handleSubmit}>Complete Test</button>
        )}
      </div>
    </div>
    </div>
  );
}

