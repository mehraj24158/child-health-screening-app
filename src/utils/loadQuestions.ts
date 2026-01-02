import Papa from 'papaparse';
import { Question } from '../types';
import { Platform } from 'react-native';

export const loadQuestions = async (): Promise<Question[]> => {
  try {
    let csvContent: string;
    
    if (Platform.OS === 'web') {
      // Web: Use fetch to load the CSV
      console.log('Loading CSV for web...');
      const response = await fetch(require('../../assets/questions.csv'));
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      csvContent = await response.text();
      console.log('CSV content loaded via fetch, length:', csvContent.length);
    } else {
      // Mobile: Use Expo's Asset system
      console.log('Loading CSV for mobile...');
      const { Asset } = require('expo-asset');
      const { FileSystem } = require('expo-file-system');
      
      const asset = Asset.fromModule(require('../../assets/questions.csv'));
      console.log('Asset created:', asset);
      
      // Download the asset if needed
      await asset.downloadAsync();
      console.log('Asset downloaded:', asset.localUri);
      
      // Read the file content
      csvContent = await FileSystem.readAsStringAsync(asset.localUri);
      console.log('CSV content loaded via FileSystem, length:', csvContent.length);
    }
    
    console.log('CSV sample:', csvContent.substring(0, 200));
    
    // Parse the CSV content
    return new Promise((resolve, reject) => {
      // Split the CSV into lines and skip the first 10 lines (metadata + empty line)
      const lines = csvContent.split('\n');
      const headerLine = lines[9]; // Line 10 (index 9) contains the actual headers
      const dataLines = lines.slice(10); // Start from line 11 (actual data)
      const csvData = headerLine + '\n' + dataLines.join('\n');
      
      console.log('Total lines:', lines.length);
      console.log('Header line:', headerLine);
      console.log('Data lines after headers:', dataLines.length);
      console.log('First data line:', dataLines[0]);
      
      Papa.parse(csvData, {
        header: true,
        skipEmptyLines: true,
        complete: (results) => {
          try {
            console.log('Parse results:', results);
            console.log('Data length:', results.data.length);
            console.log('First few rows:', results.data.slice(0, 3));
            
            // Debug: Check the actual column names
            if (results.data.length > 0) {
              const firstRow = results.data[0];
              console.log('=== DEBUG INFO ===');
              console.log('Available columns:', Object.keys(firstRow));
              console.log('First row keys and values:');
              Object.keys(firstRow).forEach(key => {
                console.log(`${key}: "${firstRow[key]}"`);
              });
              console.log('=== END DEBUG ===');
              
              // Check what age groups are actually in the data
              const ageGroups = [...new Set(results.data.map((row: any) => row['Age Group']))];
              console.log('Age groups found in CSV:', ageGroups);
            }
            
            const questions = results.data
              .filter((row: any) => row['Age Group'] && row['Question'])
              .map((row: any) => ({
                ageGroup: row['Age Group'],
                category: row['Category'],
                question: row['Question'],
                guidance: row['LMIC Guidance for Community Health Workers\' Assessment'] || '',
                green: row['Green (Normal)'] || '',
                yellow: row['Yellow ( Monitor)'] || '',
                orange: row['Orange (Urgent)'] || '',
                red: row['Red (Emergency)'] || '',
                whenToGoToClinic: row['When to Go to Clinic (When the answer is either orange or red)'] || '',
                parentGuidance: row['LMIC Guidance (Parent-Friendly) (When the answer is yellow)'] || '',
                preventiveReminder: row['Preventive Reminder (When the answer is either yellow or green)'] || ''
              }));
            
            console.log('Processed questions:', questions.length);
            console.log('Sample question:', questions[0]);
            
            resolve(questions);
          } catch (error) {
            console.error('Error processing questions:', error);
            reject(error);
          }
        },
        error: (error) => {
          console.error('CSV parse error:', error);
          reject(error);
        }
      });
    });
  } catch (error) {
    console.error('Error loading CSV:', error);
    throw error;
  }
};

export const getQuestionsForAgeGroup = async (ageGroup: string): Promise<Question[]> => {
  const allQuestions = await loadQuestions();
  console.log('Looking for age group:', ageGroup);
  console.log('Available age groups:', [...new Set(allQuestions.map(q => q.ageGroup))]);
  console.log('Total questions loaded:', allQuestions.length);
  
  const filtered = allQuestions.filter(q => q.ageGroup === ageGroup);
  console.log('Questions found for', ageGroup, ':', filtered.length);
  
  return filtered;
};
