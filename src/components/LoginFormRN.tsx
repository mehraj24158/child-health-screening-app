import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet } from 'react-native';
import { ChildProfile } from '../types';

interface LoginFormProps {
  onLogin: (profile: ChildProfile) => void;
}

const LoginForm: React.FC<LoginFormProps> = ({ onLogin }) => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [birthDate, setBirthDate] = useState('');

  const formatBirthDate = (input: string): string => {
    // Remove any non-digit characters
    const cleaned = input.replace(/\D/g, '');
    
    // Format as MM-DD-YYYY (month-day-year)
    if (cleaned.length <= 2) {
      return cleaned;
    } else if (cleaned.length <= 4) {
      return `${cleaned.slice(0, 2)}-${cleaned.slice(2)}`;
    } else {
      return `${cleaned.slice(0, 2)}-${cleaned.slice(2, 4)}-${cleaned.slice(4, 8)}`;
    }
  };

  const handleBirthDateChange = (input: string) => {
    const formatted = formatBirthDate(input);
    setBirthDate(formatted);
  };

  const isValidDate = (dateString: string): boolean => {
    // First check if we have the right format with dashes
    const regex = /^\d{2}-\d{2}-\d{4}$/;
    if (!regex.test(dateString)) return false;
    
    // Parse MM-DD-YYYY (month-day-year)
    const [month, day, year] = dateString.split('-').map(Number);
    
    // Basic validation
    if (month < 1 || month > 12) return false;
    if (day < 1 || day > 31) return false;
    if (year < 1900 || year > new Date().getFullYear()) return false;
    
    // Create date and validate it exists (e.g., no Feb 30)
    const date = new Date(year, month - 1, day);
    return date.getDate() === day && 
           date.getMonth() === month - 1 && 
           date.getFullYear() === year;
  };

  const calculateAgeInMonths = (birthDate: string): number => {
    // Convert MM-DD-YYYY to YYYY-MM-DD for Date constructor
    const [month, day, year] = birthDate.split('-');
    const birth = new Date(`${year}-${month}-${day}`);
    const today = new Date();
    const months = (today.getFullYear() - birth.getFullYear()) * 12 + 
                   (today.getMonth() - birth.getMonth());
    return Math.max(0, months);
  };

  const getAgeGroup = (ageInMonths: number): string => {
    if (ageInMonths < 6) return '0–6 months';
    if (ageInMonths <= 24) return '6–24 months';
    return '2–5 years';
  };

  const handleSubmit = () => {
    if (!firstName || !lastName || !birthDate) {
      alert('Please fill in all fields');
      return;
    }

    // Check if we have enough characters for a full date
    const cleaned = birthDate.replace(/\D/g, '');
    if (cleaned.length !== 8) {
      alert('Please enter a complete date in MM-DD-YYYY format (8 digits)');
      return;
    }

    if (!isValidDate(birthDate)) {
      alert('Invalid date! Please use MM-DD-YYYY format with a valid month (01-12).\nExample: 11191997 for 11-19-1997');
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
    <View>
      <Text style={styles.sectionTitle}>Child Information</Text>
      
      <View style={styles.inputContainer}>
        <Text style={styles.label}>First Name</Text>
        <TextInput
          style={styles.input}
          value={firstName}
          onChangeText={setFirstName}
          placeholder="Enter child's first name"
          placeholderTextColor="#9ca3af"
        />
      </View>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>Last Name</Text>
        <TextInput
          style={styles.input}
          value={lastName}
          onChangeText={setLastName}
          placeholder="Enter child's last name"
          placeholderTextColor="#9ca3af"
        />
      </View>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>Birth Date</Text>
        <TextInput
          style={styles.input}
          value={birthDate}
          onChangeText={handleBirthDateChange}
          placeholder="MM-DD-YYYY"
          placeholderTextColor="#9ca3af"
          keyboardType="numeric"
          maxLength={10}
        />
      </View>

      <Button
        title="Start Screening"
        onPress={handleSubmit}
        color="#22c55e"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#15803d',
    marginBottom: 24,
  },
  inputContainer: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    color: '#374151',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 8,
    fontSize: 16,
    backgroundColor: 'white',
  },
});

export default LoginForm;
