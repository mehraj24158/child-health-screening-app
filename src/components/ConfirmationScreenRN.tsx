import React, { useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { ChildProfile, ScreeningAnswers } from '../types';
import { saveScreeningResults, exportResultsToJSON } from '../utils/saveResults';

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
    const saveScreening = async () => {
      try {
        await saveScreeningResults(childProfile, answers);
        console.log('Screening results saved successfully');
      } catch (error) {
        console.error('Error saving screening:', error);
        Alert.alert('Error', 'Failed to save screening results');
      }
    };

    saveScreening();
  }, [childProfile, answers]);

  const handleExportResults = async () => {
    try {
      const jsonData = await exportResultsToJSON();
      
      // For React Native, we'll show the data in an alert for now
      // In a real app, you'd use Share API or file system access
      Alert.alert(
        'Export Results',
        'Results exported successfully! Check console for JSON data.',
        [
          {
            text: 'View Data',
            onPress: () => console.log('Exported Data:', jsonData)
          },
          {
            text: 'OK',
            style: 'default'
          }
        ]
      );
      
      console.log('=== EXPORTED SCREENING RESULTS ===');
      console.log(jsonData);
      console.log('=== END EXPORT ===');
      
    } catch (error) {
      console.error('Error exporting results:', error);
      Alert.alert('Error', 'Failed to export results');
    }
  };

  const getOverallRiskLevel = (): string => {
    const answerValues = Object.values(answers);
    if (answerValues.includes('red')) return 'red';
    if (answerValues.includes('orange')) return 'orange';
    if (answerValues.includes('yellow')) return 'yellow';
    return 'green';
  };

  const getRiskMessage = (level: string): { title: string; message: string; bgColor: string; textColor: string; borderColor: string } => {
    switch (level) {
      case 'green':
        return {
          title: 'All Clear!',
          message: 'The child appears to be developing normally. Continue routine care and monitoring.',
          bgColor: '#dcfce7',
          textColor: '#15803d',
          borderColor: '#22c55e'
        };
      case 'yellow':
        return {
          title: 'Monitor Closely',
          message: 'Some areas need attention. Follow up with routine monitoring and caregiver guidance.',
          bgColor: '#fef3c7',
          textColor: '#92400e',
          borderColor: '#f59e0b'
        };
      case 'orange':
        return {
          title: 'Urgent Follow-up Needed',
          message: 'Immediate attention required. Please refer to a health facility soon.',
          bgColor: '#fed7aa',
          textColor: '#9a3412',
          borderColor: '#fb923c'
        };
      case 'red':
        return {
          title: 'Emergency Care Required',
          message: 'Seek emergency medical care immediately.',
          bgColor: '#fecaca',
          textColor: '#991b1b',
          borderColor: '#ef4444'
        };
      default:
        return {
          title: 'Assessment Complete',
          message: 'Screening completed. Please review the results.',
          bgColor: '#f3f4f6',
          textColor: '#374151',
          borderColor: '#9ca3af'
        };
    }
  };

  const riskLevel = getOverallRiskLevel();
  const riskInfo = getRiskMessage(riskLevel);

  return (
    <View>
      <View style={styles.headerContainer}>
        <View style={styles.checkmarkContainer}>
          <Text style={styles.checkmark}>✓</Text>
        </View>
        <Text style={styles.title}>Screening Complete</Text>
        <Text style={styles.subtitle}>Results for {childProfile.firstName} {childProfile.lastName}</Text>
      </View>

      <View style={[
        styles.riskContainer,
        {
          backgroundColor: riskInfo.bgColor,
          borderColor: riskInfo.borderColor,
        }
      ]}>
        <Text style={[styles.riskTitle, { color: riskInfo.textColor }]}>
          {riskInfo.title}
        </Text>
        <Text style={[styles.riskMessage, { color: riskInfo.textColor }]}>
          {riskInfo.message}
        </Text>
      </View>

      <View style={styles.infoContainer}>
        <Text style={styles.infoTitle}>Child Information</Text>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Name:</Text>
          <Text style={styles.infoValue}>{childProfile.firstName} {childProfile.lastName}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Age:</Text>
          <Text style={styles.infoValue}>{childProfile.ageInMonths} months ({childProfile.ageGroup})</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Date of Birth:</Text>
          <Text style={styles.infoValue}>{new Date(childProfile.birthDate).toLocaleDateString()}</Text>
        </View>
      </View>

      <View style={styles.infoContainer}>
        <Text style={styles.infoTitle}>Screening Summary</Text>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Questions Answered:</Text>
          <Text style={styles.infoValue}>{Object.keys(answers).length}</Text>
        </View>
        <View style={styles.infoRow}>
          <Text style={styles.infoLabel}>Risk Level:</Text>
          <Text style={[
            styles.infoValue,
            { 
              color: riskLevel === 'green' ? '#22c55e' : 
                     riskLevel === 'yellow' ? '#f59e0b' : 
                     riskLevel === 'orange' ? '#fb923c' : '#ef4444'
            }
          ]}>
            {riskLevel.charAt(0).toUpperCase() + riskLevel.slice(1)}
          </Text>
        </View>
      </View>

      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={styles.primaryButton}
          onPress={onNewScreening}
        >
          <Text style={styles.primaryButtonText}>Start New Screening</Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={handleExportResults}
        >
          <Text style={styles.secondaryButtonText}>Export Results</Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={() => Alert.alert('Print', 'Print functionality would be implemented here.')}
        >
          <Text style={styles.secondaryButtonText}>Print Results</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  headerContainer: {
    alignItems: 'center',
    marginBottom: 24,
  },
  checkmarkContainer: {
    width: 64,
    height: 64,
    backgroundColor: '#dcfce7',
    borderRadius: 32,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  checkmark: {
    fontSize: 32,
    color: '#22c55e',
    fontWeight: 'bold',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#15803d',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#6b7280',
    textAlign: 'center',
  },
  riskContainer: {
    padding: 16,
    borderRadius: 8,
    borderWidth: 2,
    marginBottom: 24,
  },
  riskTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  riskMessage: {
    fontSize: 14,
  },
  infoContainer: {
    backgroundColor: '#f9fafb',
    borderRadius: 8,
    padding: 16,
    marginBottom: 24,
  },
  infoTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 12,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  infoLabel: {
    fontSize: 14,
    color: '#6b7280',
  },
  infoValue: {
    fontSize: 14,
    fontWeight: '500',
    color: '#111827',
  },
  buttonContainer: {
    gap: 12,
  },
  primaryButton: {
    backgroundColor: '#22c55e',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  primaryButtonText: {
    fontSize: 16,
    fontWeight: '500',
    color: 'white',
  },
  secondaryButton: {
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#d1d5db',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  secondaryButtonText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#374151',
  },
});

export default ConfirmationScreen;
