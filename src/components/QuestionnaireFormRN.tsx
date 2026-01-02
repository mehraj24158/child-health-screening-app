import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ActivityIndicator, ScrollView } from 'react-native';
import { ChildProfile, Question, ScreeningAnswers } from '../types';
import { getQuestionsForAgeGroup } from '../utils/loadQuestions';

interface QuestionnaireFormProps {
  childProfile: ChildProfile;
  onComplete: (answers: ScreeningAnswers) => void;
  onNoQuestions?: () => void;
}

const QuestionnaireForm: React.FC<QuestionnaireFormProps> = ({ 
  childProfile, 
  onComplete,
  onNoQuestions
}) => {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [answers, setAnswers] = useState<ScreeningAnswers>({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadQuestions = async () => {
      try {
        const ageGroupQuestions = await getQuestionsForAgeGroup(childProfile.ageGroup);
        setQuestions(ageGroupQuestions);
        setLoading(false);
      } catch (error) {
        console.error('Error loading questions:', error);
        setLoading(false);
      }
    };

    loadQuestions();
  }, [childProfile.ageGroup]);

  const handleAnswer = (questionId: string, answer: string) => {
    setAnswers(prev => ({
      ...prev,
      [questionId]: answer
    }));
  };

  const handleSubmit = () => {
    // Check if all questions are answered
    const unansweredQuestions = questions.filter(q => !answers[q.question]);
    
    if (unansweredQuestions.length > 0) {
      alert(`Please answer all ${questions.length} questions before submitting.`);
      return;
    }

    onComplete(answers);
  };

  const getOptionColor = (isSelected: boolean): string => {
    return isSelected ? '#22c55e' : '#f3f4f6';
  };

  const getOptionBorderColor = (isSelected: boolean): string => {
    return isSelected ? '#22c55e' : '#d1d5db';
  };

  const formatAge = (ageInMonths: number): string => {
    const years = Math.floor(ageInMonths / 12);
    const months = ageInMonths % 12;
    
    if (years === 0) {
      return `${months} month${months !== 1 ? 's' : ''} old`;
    } else if (months === 0) {
      return `${years} year${years !== 1 ? 's' : ''} old`;
    } else {
      return `${years} year${years !== 1 ? 's' : ''} and ${months} month${months !== 1 ? 's' : ''} old`;
    }
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#22c55e" />
        <Text style={styles.loadingText}>Loading questions...</Text>
      </View>
    );
  }

  if (questions.length === 0) {
    return (
      <View style={styles.noQuestionsContainer}>
        <Text style={styles.noQuestionsText}>No questions available for this age group.</Text>
        <Text style={styles.noQuestionsSubtext}>
          Age: {formatAge(childProfile.ageInMonths)}
        </Text>
        <TouchableOpacity
          style={styles.newPatientButton}
          onPress={() => {
            if (onNoQuestions) {
              onNoQuestions();
            }
          }}
        >
          <Text style={styles.newPatientButtonText}>Enter New Patient</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const currentQuestion = questions[0]; // For header display
  const progress = (Object.keys(answers).length / questions.length) * 100;

  return (
    <ScrollView style={styles.container}>
      <View style={styles.progressContainer}>
        <View style={styles.progressHeader}>
          <Text style={styles.progressTitle}>
            {childProfile.firstName}'s Screening
          </Text>
          <Text style={styles.progressText}>
            {Object.keys(answers).length} of {questions.length} answered
          </Text>
        </View>
        
        <View style={styles.progressBar}>
          <View 
            style={[
              styles.progressFill, 
              { width: `${progress}%` }
            ]}
          />
        </View>
      </View>

      <View style={styles.questionsContainer}>
        {questions.map((question, index) => (
          <View key={index} style={styles.questionCard}>
            <View style={styles.questionHeader}>
              <Text style={styles.categoryText}>
                {question.category}
              </Text>
              <Text style={styles.questionNumber}>
                Question {index + 1}
              </Text>
            </View>
            <Text style={styles.questionText}>
              {question.question}
            </Text>

            <View style={styles.optionsContainer}>
              {['green', 'yellow', 'orange', 'red'].map((level) => {
                const levelText = question[level as keyof Question] as string;
                if (!levelText) return null;

                const isSelected = answers[question.question] === level;

                return (
                  <TouchableOpacity
                    key={level}
                    style={[
                      styles.optionCard,
                      {
                        backgroundColor: getOptionColor(isSelected),
                        borderColor: getOptionBorderColor(isSelected),
                      }
                    ]}
                    onPress={() => handleAnswer(question.question, level)}
                  >
                    <View style={styles.optionContent}>
                      <View style={[
                        styles.radioCircle,
                        {
                          borderColor: isSelected ? getOptionBorderColor(isSelected) : '#9ca3af',
                          backgroundColor: isSelected ? getOptionBorderColor(isSelected) : 'transparent',
                        }
                      ]}>
                        {isSelected && (
                          <View style={styles.radioInner} />
                        )}
                      </View>
                      <View style={styles.optionTextContainer}>
                        <Text style={styles.optionDescription}>{levelText}</Text>
                      </View>
                    </View>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>
        ))}
      </View>

      <View style={styles.submitContainer}>
        <TouchableOpacity
          style={[
            styles.submitButton,
            { opacity: Object.keys(answers).length === questions.length ? 1 : 0.5 }
          ]}
          onPress={handleSubmit}
          disabled={Object.keys(answers).length !== questions.length}
        >
          <Text style={styles.submitButtonText}>
            Complete Screening ({Object.keys(answers).length}/{questions.length})
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 40,
  },
  noQuestionsContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 40,
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: '#6b7280',
  },
  noQuestionsText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
    textAlign: 'center',
  },
  noQuestionsSubtext: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 24,
    textAlign: 'center',
  },
  newPatientButton: {
    backgroundColor: '#22c55e',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  newPatientButtonText: {
    fontSize: 16,
    fontWeight: '500',
    color: 'white',
  },
  progressContainer: {
    marginBottom: 24,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  progressTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#15803d',
  },
  progressText: {
    fontSize: 14,
    color: '#6b7280',
  },
  progressBar: {
    height: 8,
    backgroundColor: '#e5e7eb',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#22c55e',
  },
  questionsContainer: {
    gap: 16,
  },
  questionCard: {
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 16,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  questionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  categoryText: {
    fontSize: 12,
    color: '#6b7280',
  },
  questionNumber: {
    fontSize: 12,
    color: '#6b7280',
    fontWeight: '500',
  },
  questionText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#111827',
    marginBottom: 16,
  },
  optionsContainer: {
    gap: 12,
  },
  optionCard: {
    borderWidth: 2,
    borderRadius: 8,
    padding: 12,
  },
  optionContent: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  radioCircle: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    marginRight: 12,
    marginTop: 2,
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioInner: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: 'white',
  },
  optionTextContainer: {
    flex: 1,
  },
  optionTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 4,
  },
  optionDescription: {
    fontSize: 14,
    color: '#4b5563',
  },
  submitContainer: {
    paddingVertical: 24,
  },
  submitButton: {
    backgroundColor: '#22c55e',
    paddingVertical: 16,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignItems: 'center',
  },
  submitButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: 'white',
  },
});

export default QuestionnaireForm;
