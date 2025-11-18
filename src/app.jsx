import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { QuizProvider } from './context/QuizContext';
import LoginPage from './pages/loginPage';
import QuizBuilderPage from './pages/quizBuilderPage';
import TestPage from './pages/testPage';
import ResultsPage from './pages/resultsPage';

function App() {
  return (
    <QuizProvider>
      <Router>
        <Routes>
          <Route path="/" element={<LoginPage />} />
          <Route path="/builder" element={<QuizBuilderPage />} />
          <Route path="/test" element={<TestPage />} />
          <Route path="/results" element={<ResultsPage />} />
        </Routes>
      </Router>
    </QuizProvider>
  );
}

export default App;
