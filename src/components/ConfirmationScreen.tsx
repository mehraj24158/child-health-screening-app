import React, { useEffect } from 'react';
import { ChildProfile, ScreeningAnswers } from '../types';

interface ConfirmationScreenProps {
  childProfile: ChildProfile;
  answers: ScreeningAnswers;
  onNewScreening: () => void;
}

const ConfirmationScreen: React.FC<ConfirmationScreenProps> = ({
  childProfile,
  answers,
  onNewScreening
}) => {
  useEffect(() => {
    // Save to localStorage
    const screeningData = {
      profile: childProfile,
      answers: answers,
      timestamp: new Date().toISOString()
    };
    
    const existingScreenings = JSON.parse(localStorage.getItem('screenings') || '[]');
    existingScreenings.push(screeningData);
    localStorage.setItem('screenings', JSON.stringify(existingScreenings));
  }, [childProfile, answers]);

  const getOverallRiskLevel = (): string => {
    const answerValues = Object.values(answers);
    if (answerValues.includes('red')) return 'red';
    if (answerValues.includes('orange')) return 'orange';
    if (answerValues.includes('yellow')) return 'yellow';
    return 'green';
  };

  const getRiskMessage = (level: string): { title: string; message: string; color: string } => {
    switch (level) {
      case 'green':
        return {
          title: 'All Clear!',
          message: 'The child appears to be developing normally. Continue routine care and monitoring.',
          color: 'text-green-700 bg-green-50 border-green-200'
        };
      case 'yellow':
        return {
          title: 'Monitor Closely',
          message: 'Some areas need attention. Follow up with routine monitoring and caregiver guidance.',
          color: 'text-yellow-700 bg-yellow-50 border-yellow-200'
        };
      case 'orange':
        return {
          title: 'Urgent Follow-up Needed',
          message: 'Immediate attention required. Please refer to a health facility soon.',
          color: 'text-orange-700 bg-orange-50 border-orange-200'
        };
      case 'red':
        return {
          title: 'Emergency Care Required',
          message: 'Seek emergency medical care immediately.',
          color: 'text-red-700 bg-red-50 border-red-200'
        };
      default:
        return {
          title: 'Assessment Complete',
          message: 'Screening completed. Please review the results.',
          color: 'text-gray-700 bg-gray-50 border-gray-200'
        };
    }
  };

  const riskLevel = getOverallRiskLevel();
  const riskInfo = getRiskMessage(riskLevel);

  return (
    <div>
      <div className="text-center mb-6">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h2 className="text-2xl font-bold text-green-700 mb-2">Screening Complete</h2>
        <p className="text-gray-600">Results for {childProfile.firstName} {childProfile.lastName}</p>
      </div>

      <div className={`p-4 rounded-lg border-2 mb-6 ${riskInfo.color}`}>
        <h3 className="font-bold text-lg mb-2">{riskInfo.title}</h3>
        <p className="text-sm">{riskInfo.message}</p>
      </div>

      <div className="bg-gray-50 rounded-lg p-4 mb-6">
        <h4 className="font-semibold text-gray-700 mb-3">Child Information</h4>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-600">Name:</span>
            <span className="font-medium">{childProfile.firstName} {childProfile.lastName}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Age:</span>
            <span className="font-medium">{childProfile.ageInMonths} months ({childProfile.ageGroup})</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Date of Birth:</span>
            <span className="font-medium">{new Date(childProfile.birthDate).toLocaleDateString()}</span>
          </div>
        </div>
      </div>

      <div className="bg-gray-50 rounded-lg p-4 mb-6">
        <h4 className="font-semibold text-gray-700 mb-3">Screening Summary</h4>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-600">Questions Answered:</span>
            <span className="font-medium">{Object.keys(answers).length}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Risk Level:</span>
            <span className={`font-medium capitalize ${riskLevel === 'green' ? 'text-green-600' : riskLevel === 'yellow' ? 'text-yellow-600' : riskLevel === 'orange' ? 'text-orange-600' : 'text-red-600'}`}>
              {riskLevel}
            </span>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        <button
          onClick={onNewScreening}
          className="w-full bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition-colors font-medium"
        >
          Start New Screening
        </button>
        
        <button
          onClick={() => window.print()}
          className="w-full border border-gray-300 text-gray-700 py-2 px-4 rounded-lg hover:bg-gray-50 transition-colors font-medium"
        >
          Print Results
        </button>
      </div>
    </div>
  );
};

export default ConfirmationScreen;
