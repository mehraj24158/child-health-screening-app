export interface ChildProfile {
  firstName: string;
  lastName: string;
  birthDate: string;
  ageInMonths: number;
  ageGroup: string;
}

export interface Question {
  ageGroup: string;
  category: string;
  question: string;
  guidance: string;
  green: string;
  yellow: string;
  orange: string;
  red: string;
  whenToGoToClinic: string;
  parentGuidance: string;
  preventiveReminder: string;
}

export interface ScreeningAnswers {
  [questionId: string]: string;
}

export interface ScreeningResult {
  profile: ChildProfile;
  answers: ScreeningAnswers;
  timestamp: string;
}
