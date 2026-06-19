import { useState } from 'react';
import LandingPage from './wie-week/Landing/LandingPage';
import TransitionPage from './wie-week/Transition/TransitionPage';
import './index.css';

function App() {
  const [currentPage, setCurrentPage] = useState('landing');

  const handleStartGame = () => {
    setCurrentPage('transition');
  };

  const handleTransitionComplete = () => {
    // Redirect to the crewmate protocol game
    window.location.href = '/crewmate_protocol.html';
  };

  return (
    <>
      {currentPage === 'landing' && (
        <LandingPage onStartGame={handleStartGame} />
      )}
      {currentPage === 'transition' && (
        <TransitionPage onComplete={handleTransitionComplete} />
      )}
    </>
  );
}

export default App;

