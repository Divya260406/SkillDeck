const bcrypt = require('bcryptjs');
const Company = require('./models/Company');
const Question = require('./models/Question');

const seedDatabase = async () => {
  try {
    // Clear existing data
    await Company.deleteMany({});
    await Question.deleteMany({});

    // Create companies with predefined credentials and criteria
    const companies = [
      {
        _id: 'company-a',
        name: 'TechCorp Solutions',
        email: 'hr@techcorp.com',
        password: await bcrypt.hash('techcorp123', 12),
        criteria: { aptitude: 80, technical: 60, coding: 40 }
      },
      {
        _id: 'company-b',
        name: 'InnovateSoft',
        email: 'hr@innovatesoft.com',
        password: await bcrypt.hash('innovate123', 12),
        criteria: { aptitude: 70, technical: 50, coding: 50 }
      },
      {
        _id: 'company-c',
        name: 'DataDriven Inc',
        email: 'hr@datadriven.com',
        password: await bcrypt.hash('datadriven123', 12),
        criteria: { aptitude: 90, technical: 50, coding: 30 }
      },
      {
        _id: 'company-d',
        name: 'CodeMasters Ltd',
        email: 'hr@codemasters.com',
        password: await bcrypt.hash('codemasters123', 12),
        criteria: { aptitude: 75, technical: 55, coding: 60 }
      }
    ];

    await Company.insertMany(companies);

    // Static questions for each company
    const questionsData = [];

    // Company A Questions
    const companyAQuestions = [
      // Aptitude Questions
      ...Array.from({ length: 20 }, (_, i) => ({
        companyId: 'company-a',
        type: 'aptitude',
        question: `Aptitude Question ${i + 1}: If a train travels 120 km in 2 hours, what is its speed?`,
        options: ['50 km/h', '60 km/h', '70 km/h', '80 km/h'],
        correctAnswer: 1
      })),
      // Technical Questions
      ...Array.from({ length: 20 }, (_, i) => ({
        companyId: 'company-a',
        type: 'technical',
        question: `Technical Question ${i + 1}: What does HTML stand for?`,
        options: ['Hyper Text Markup Language', 'High Tech Modern Language', 'Home Tool Markup Language', 'Hyperlink and Text Markup Language'],
        correctAnswer: 0
      })),
      // Coding Questions
      ...Array.from({ length: 20 }, (_, i) => ({
        companyId: 'company-a',
        type: 'coding',
        question: `Coding Question ${i + 1}: What is the time complexity of binary search?`,
        options: ['O(n)', 'O(log n)', 'O(n²)', 'O(1)'],
        correctAnswer: 1
      }))
    ];

    // Company B Questions
    const companyBQuestions = [
      // Aptitude Questions
      ...Array.from({ length: 20 }, (_, i) => ({
        companyId: 'company-b',
        type: 'aptitude',
        question: `Aptitude Question ${i + 1}: If 5 workers can build a wall in 10 days, how many days will it take 10 workers?`,
        options: ['5 days', '15 days', '20 days', '25 days'],
        correctAnswer: 0
      })),
      // Technical Questions
      ...Array.from({ length: 20 }, (_, i) => ({
        companyId: 'company-b',
        type: 'technical',
        question: `Technical Question ${i + 1}: Which protocol is used for secure web communication?`,
        options: ['HTTP', 'HTTPS', 'FTP', 'SMTP'],
        correctAnswer: 1
      })),
      // Coding Questions
      ...Array.from({ length: 20 }, (_, i) => ({
        companyId: 'company-b',
        type: 'coding',
        question: `Coding Question ${i + 1}: Which data structure follows LIFO principle?`,
        options: ['Queue', 'Stack', 'Array', 'Linked List'],
        correctAnswer: 1
      }))
    ];

    // Company C Questions
    const companyCQuestions = [
      // Aptitude Questions
      ...Array.from({ length: 20 }, (_, i) => ({
        companyId: 'company-c',
        type: 'aptitude',
        question: `Aptitude Question ${i + 1}: What is 25% of 200?`,
        options: ['25', '50', '75', '100'],
        correctAnswer: 1
      })),
      // Technical Questions
      ...Array.from({ length: 20 }, (_, i) => ({
        companyId: 'company-c',
        type: 'technical',
        question: `Technical Question ${i + 1}: What is the purpose of CSS?`,
        options: ['Database management', 'Styling web pages', 'Server-side scripting', 'Network protocols'],
        correctAnswer: 1
      })),
      // Coding Questions
      ...Array.from({ length: 20 }, (_, i) => ({
        companyId: 'company-c',
        type: 'coding',
        question: `Coding Question ${i + 1}: What does SQL stand for?`,
        options: ['Simple Query Language', 'Structured Query Language', 'Standard Query Language', 'Sequential Query Language'],
        correctAnswer: 1
      }))
    ];

    // Company D Questions
    const companyDQuestions = [
      // Aptitude Questions
      ...Array.from({ length: 20 }, (_, i) => ({
        companyId: 'company-d',
        type: 'aptitude',
        question: `Aptitude Question ${i + 1}: If x + 5 = 12, what is the value of x?`,
        options: ['5', '6', '7', '8'],
        correctAnswer: 2
      })),
      // Technical Questions
      ...Array.from({ length: 20 }, (_, i) => ({
        companyId: 'company-d',
        type: 'technical',
        question: `Technical Question ${i + 1}: Which language is primarily used for Android app development?`,
        options: ['Swift', 'Java/Kotlin', 'Python', 'Ruby'],
        correctAnswer: 1
      })),
      // Coding Questions
      ...Array.from({ length: 20 }, (_, i) => ({
        companyId: 'company-d',
        type: 'coding',
        question: `Coding Question ${i + 1}: What is the correct way to declare a variable in JavaScript?`,
        options: ['var name;', 'variable name;', 'v name;', 'declare name;'],
        correctAnswer: 0
      }))
    ];

    // Combine all questions
    questionsData.push(...companyAQuestions, ...companyBQuestions, ...companyCQuestions, ...companyDQuestions);

    await Question.insertMany(questionsData);

    console.log('Database seeded successfully!');
    console.log('Company Login Credentials:');
    console.log('1. TechCorp Solutions - hr@techcorp.com : techcorp123');
    console.log('2. InnovateSoft - hr@innovatesoft.com : innovate123');
    console.log('3. DataDriven Inc - hr@datadriven.com : datadriven123');
    console.log('4. CodeMasters Ltd - hr@codemasters.com : codemasters123');
  } catch (error) {
    console.error('Error seeding database:', error);
  }
};

module.exports = seedDatabase;