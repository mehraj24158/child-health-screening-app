import React, { useState } from 'react';
import { ChildProfile } from '../types';

interface LoginFormProps {
  onLogin: (profile: ChildProfile) => void;
}

const LoginForm: React.FC<LoginFormProps> = ({ onLogin }) => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [birthDate, setBirthDate] = useState('');

  const calculateAgeInMonths = (birthDate: string): number => {
    const birth = new Date(birthDate);
    const today = new Date();
    const months = (today.getFullYear() - birth.getFullYear()) * 12 + 
                   (today.getMonth() - birth.getMonth());
    return Math.max(0, months);
  };

  const getAgeGroup = (ageInMonths: number): string => {
    if (ageInMonths <= 6) return '0–6 months';
    if (ageInMonths <= 24) return '6–24 months';
    return '2–5 years';
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!firstName || !lastName || !birthDate) {
      alert('Please fill in all fields');
      return;
    }

    const ageInMonths = calculateAgeInMonths(birthDate);
    const ageGroup = getAgeGroup(ageInMonths);

    const profile: ChildProfile = {
      firstName,
      lastName,
      birthDate,
      ageInMonths,
      ageGroup
    };

    onLogin(profile);
  };

  return (
    <div>
      <h2 className="text-xl font-semibold text-green-700 mb-6">Child Information</h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            First Name
          </label>
          <input
            type="text"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            placeholder="Enter child's first name"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Last Name
          </label>
          <input
            type="text"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            placeholder="Enter child's last name"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Birth Date
          </label>
          <input
            type="date"
            value={birthDate}
            onChange={(e) => setBirthDate(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
            max={new Date().toISOString().split('T')[0]}
          />
        </div>

        <button
          type="submit"
          className="w-full bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition-colors font-medium"
        >
          Start Screening
        </button>
      </form>
    </div>
  );
};

export default LoginForm;
