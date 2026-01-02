# Child Health Screening App

A React Native Expo application for child health screening with age-appropriate questionnaire system.

## Features

- 📱 **Cross-platform**: Works on web, iOS, and Android
- 📊 **CSV-based Questions**: Flexible questionnaire system using external CSV data
- 👶 **Age-appropriate**: Automatically filters questions by child's age group
- 💾 **Local Storage**: Results saved locally using AsyncStorage
- 🎨 **Clean UI**: Neutral styling during questionnaire, risk assessment on completion
- 📅 **Smart Date Input**: MM-DD-YYYY format with auto-formatting
- 📤 **Export Results**: JSON export functionality for screening data

## Age Groups

- **0–6 months**: Infant screening
- **6–24 months**: Toddler screening  
- **2–5 years**: Preschool screening

## Tech Stack

- **React Native** with **Expo**
- **TypeScript** for type safety
- **PapaParse** for CSV parsing
- **AsyncStorage** for local data persistence
- **TailwindCSS** for styling

## Getting Started

### Prerequisites
- Node.js 16+
- Expo CLI

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd hackathon

# Install dependencies
npm install

# Start development server
npm start
```

### Running the App

```bash
# Web
npm run web

# Mobile (requires Expo Go app)
npx expo start
```

## Project Structure

```
src/
├── components/          # React components
│   ├── LoginFormRN.tsx      # Login form with date input
│   ├── QuestionnaireFormRN.tsx  # Questionnaire display
│   └── ConfirmationScreenRN.tsx # Results summary
├── utils/               # Utility functions
│   ├── loadQuestions.ts     # CSV parsing and filtering
│   └── saveResults.ts        # Data persistence
├── types.ts             # TypeScript type definitions
└── assets/              # Static assets
    └── questions.csv    # Questionnaire data
```

## CSV Format

The `questions.csv` file contains screening questions with the following structure:

- **Age Group**: Target age range (0–6 months, 6–24 months, 2–5 years)
- **Category**: Health, Development, Nutrition & Feeding
- **Question**: The screening question
- **Risk Levels**: Green (Normal), Yellow (Monitor), Orange (Urgent), Red (Emergency)
- **Guidance**: Professional and parent-friendly guidance

## Data Flow

1. **Login**: Enter child's information and birth date
2. **Age Calculation**: Automatically determine age group
3. **Question Loading**: Filter CSV questions by age group
4. **Screening**: Answer all questions on single page
5. **Results**: View risk assessment and save locally
6. **Export**: Download results as JSON

## Local Storage

Screening results are stored locally using AsyncStorage:
```json
{
  "profile": {
    "firstName": "John",
    "lastName": "Doe", 
    "birthDate": "12-01-2023",
    "ageInMonths": 13,
    "ageGroup": "6–24 months"
  },
  "answers": {
    "question1": "green",
    "question2": "yellow",
    ...
  },
  "timestamp": "2024-01-02T15:30:00.000Z"
}
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.
