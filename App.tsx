import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View, Text, SafeAreaView, ScrollView } from 'react-native';
import LoginForm from './src/components/LoginFormRN';
import QuestionnaireForm from './src/components/QuestionnaireFormRN';
import ConfirmationScreen from './src/components/ConfirmationScreenRN';
import { ChildProfile, ScreeningAnswers } from './src/types';

type Screen = 'login' | 'questionnaire' | 'confirmation';

export default function App() {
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

  const handleNoQuestions = () => {
    // Reset to login to enter new patient
    handleNewScreening();
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="light" backgroundColor="#22c55e" />
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.card}>
          <View style={styles.header}>
            <Text style={styles.title}>Totto Gemma</Text>
            <Text style={styles.subtitle}>Child Development Screening</Text>
          </View>

          {currentScreen === 'login' && (
            <LoginForm onLogin={handleLogin} />
          )}

          {currentScreen === 'questionnaire' && childProfile && (
            <QuestionnaireForm
              childProfile={childProfile}
              onComplete={handleComplete}
              onNoQuestions={handleNoQuestions}
            />
          )}

          {currentScreen === 'confirmation' && childProfile && (
            <ConfirmationScreen
              childProfile={childProfile}
              answers={answers}
              onNewScreening={handleNewScreening}
            />
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0fdf4',
  },
  scrollContainer: {
    flexGrow: 1,
    padding: 16,
  },
  card: {
    backgroundColor: 'white',
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
    padding: 24,
  },
  header: {
    alignItems: 'center',
    marginBottom: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#15803d',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: '#6b7280',
  },
});
