import React, { useContext } from 'react';
import { QuizContext } from '../context/QuizContext';
import { useNavigate } from 'react-router-dom';

export default function ResultsPage() {
  const {
    results,
    questions,
    userAnswers,
    user,
    setUser,
    setUserAnswers,
    setResults
  } = useContext(QuizContext);

  const navigate = useNavigate();

  // Construct test data to save/share
  const testData = {
    user,
    results,
    questions,
    userAnswers
  };

  const handleSave = () => {
    const fileData = JSON.stringify(testData, null, 2);
    const blob = new Blob([fileData], { type: 'application/json' });
    const url = URL.createObjectURL(blob);

    const link = document.createElement('a');
    link.href = url;
    link.download = 'quiz-results.json';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleShare = async () => {
    try {
      const response = await fetch('/api/share', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(testData),
      });
      const { shareId } = await response.json();
      const shareUrl = `${window.location.origin}/shared/${shareId}`;
      navigator.clipboard.writeText(shareUrl);
      alert('Shareable link copied to clipboard!');
    } catch (error) {
      alert('Failed to share quiz. Please try again.');
    }
  };

  const handleLogout = () => {
    setUser(null);
    navigate('/');
  };

  const goToBuilder = () => {
    navigate('/builder');
  };

  const retakeTest = () => {
    setUserAnswers({});
    setResults(null);
    navigate('/test');
  };

  if (!results) {
    return (
      <div className="container">
        <h2>No results found</h2>
        <p>Please complete a test first.</p>
        <button onClick={() => navigate('/test')}>Go to Test</button>
      </div>
    );
  }

  return (
    <div className="resultsContainer">
      <button className='logOut2' onClick={handleLogout}>Log Out</button>
      <h2>Results</h2>
      <p>Correct: {results.correct}</p>
      <p>Incorrect: {results.incorrect}</p>
      <ul>
        {questions.map((q, i) => (
          <li key={i}>
            <strong style={{ color: 'rgba(13, 65, 111, 1)' }}>{q.question}</strong><br />
            Your answer: {userAnswers[i] || 'No answer'}<br />
            Correct answer: {q.answer}
          </li>
        ))}
      </ul>
      <div className='resultsButtons' style={{ marginTop: '20px' }}>
        <button onClick={goToBuilder}>Return to Quiz Builder</button>
        <button className='retakeButton' onClick={retakeTest} style={{ marginLeft: '10px' }}>Retake Test</button>
        <div style={{ marginTop: '10px' }}>
          <button onClick={handleSave}>Save Quiz</button>
          <button onClick={handleShare} style={{ marginLeft: '10px' }}>Share Quiz</button>
        </div>
      </div>
    </div>
  );
}


