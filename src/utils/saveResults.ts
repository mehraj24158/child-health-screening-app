import { ChildProfile, ScreeningAnswers } from '../types';

export const saveScreeningResults = async (
  childProfile: ChildProfile, 
  answers: ScreeningAnswers
): Promise<void> => {
  try {
    const screeningData = {
      profile: childProfile,
      answers: answers,
      timestamp: new Date().toISOString(),
      completedAt: new Date().toLocaleString()
    };

    // In React Native, we'll use AsyncStorage for now
    // For local file saving, we would need additional permissions
    const existingScreenings = await getStoredScreenings();
    existingScreenings.push(screeningData);
    
    // Save to AsyncStorage (for now)
    const { AsyncStorage } = require('@react-native-async-storage/async-storage');
    await AsyncStorage.setItem('screenings', JSON.stringify(existingScreenings));
    
    console.log('Screening results saved successfully');
    console.log(`Total screenings: ${existingScreenings.length}`);
    
  } catch (error) {
    console.error('Error saving screening results:', error);
    throw error;
  }
};

export const getStoredScreenings = async (): Promise<any[]> => {
  try {
    const { AsyncStorage } = require('@react-native-async-storage/async-storage');
    const stored = await AsyncStorage.getItem('screenings');
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('Error retrieving stored screenings:', error);
    return [];
  }
};

export const exportResultsToJSON = async (): Promise<string> => {
  try {
    const screenings = await getStoredScreenings();
    
    const exportData = {
      exportDate: new Date().toISOString(),
      totalScreenings: screenings.length,
      screenings: screenings
    };
    
    return JSON.stringify(exportData, null, 2);
  } catch (error) {
    console.error('Error exporting results:', error);
    throw error;
  }
};
