import React, { useState } from 'react';
import LoginForm from './components/LoginForm';
import QuestionnaireForm from './components/QuestionnaireForm';
import ConfirmationScreen from './components/ConfirmationScreen';
import { ChildProfile, ScreeningAnswers } from './types';

type Screen = 'login' | 'questionnaire' | 'confirmation';

function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('login');
  const [childProfile, setChildProfile] = useState<ChildProfile | null>(null);
  const [answers, setAnswers] = useState<ScreeningAnswers>({});

  const handleLogin = (profile: ChildProfile) => {
    setChildProfile(profile);
    setCurrentScreen('questionnaire');
  };

  const handleComplete = (screeningAnswers: ScreeningAnswers) => {
    setAnswers(screeningAnswers);
    setCurrentScreen('confirmation');
  };

  const handleNewScreening = () => {
    setChildProfile(null);
    setAnswers({});
    setCurrentScreen('login');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-white">
      <div className="container mx-auto px-4 py-8 max-w-md">
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="text-center mb-6">
            <h1 className="text-2xl font-bold text-green-700">Totto Gemma</h1>
            <p className="text-sm text-gray-600 mt-1">Child Development Screening</p>
          </div>

          {currentScreen === 'login' && (
            <LoginForm onLogin={handleLogin} />
          )}

          {currentScreen === 'questionnaire' && childProfile && (
            <QuestionnaireForm
              childProfile={childProfile}
              onComplete={handleComplete}
            />
          )}

          {currentScreen === 'confirmation' && childProfile && (
            <ConfirmationScreen
              childProfile={childProfile}
              answers={answers}
              onNewScreening={handleNewScreening}
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
