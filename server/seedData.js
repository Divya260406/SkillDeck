const bcrypt = require('bcryptjs');
const Company = require('./models/Company');
const Question = require('./models/Question');

const seedDatabase = async () => {
  try {
    await Company.deleteMany({});
    await Question.deleteMany({});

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

    const questionsData = [];

    const companyAQuestions = [
      // APTITUDE (10)
      { companyId: 'company-a', type: 'aptitude', question: 'What is 10% of 150?', options: ['10', '15', '20', '25'], correctAnswer: 1 },
      { companyId: 'company-a', type: 'aptitude', question: 'Simplify: 3 × (2 + 4)', options: ['18', '12', '9', '6'], correctAnswer: 1 },
      { companyId: 'company-a', type: 'aptitude', question: 'What comes next in the series: 2, 4, 6, 8, ?', options: ['10', '12', '14', '16'], correctAnswer: 0 },
      { companyId: 'company-a', type: 'aptitude', question: 'Which number is divisible by 5?', options: ['21', '22', '23', '25'], correctAnswer: 3 },
      { companyId: 'company-a', type: 'aptitude', question: 'Solve: 5 + (10 ÷ 2)', options: ['10', '15', '12', '7'], correctAnswer: 2 },
      { companyId: 'company-a', type: 'aptitude', question: 'Which is greater: 3/4 or 2/3?', options: ['3/4', '2/3', 'Equal', 'Cannot say'], correctAnswer: 0 },
      { companyId: 'company-a', type: 'aptitude', question: 'What is the square of 7?', options: ['42', '48', '49', '56'], correctAnswer: 2 },
      { companyId: 'company-a', type: 'aptitude', question: 'Which one is a prime number?', options: ['4', '6', '8', '7'], correctAnswer: 3 },
      { companyId: 'company-a', type: 'aptitude', question: 'Find the LCM of 4 and 5.', options: ['9', '10', '12', '20'], correctAnswer: 1 },
      { companyId: 'company-a', type: 'aptitude', question: 'If x = 2, find value of x² + 2x', options: ['6', '8', '10', '12'], correctAnswer: 2 },

      // TECHNICAL (10)
      { companyId: 'company-a', type: 'technical', question: 'What does HTML stand for?', options: ['Hyper Trainer Marking Language', 'Hyper Text Markup Language', 'Hyper Text Marketing Language', 'Hyper Tool Markup Language'], correctAnswer: 1 },
      { companyId: 'company-a', type: 'technical', question: 'Which tag is used to link CSS in HTML?', options: ['<script>', '<style>', '<link>', '<css>'], correctAnswer: 2 },
      { companyId: 'company-a', type: 'technical', question: 'Which is not a database?', options: ['MongoDB', 'MySQL', 'Node.js', 'PostgreSQL'], correctAnswer: 2 },
      { companyId: 'company-a', type: 'technical', question: 'Which language is used for backend?', options: ['HTML', 'Python', 'CSS', 'Photoshop'], correctAnswer: 1 },
      { companyId: 'company-a', type: 'technical', question: 'Which protocol is used to send email?', options: ['HTTP', 'FTP', 'SMTP', 'TCP'], correctAnswer: 2 },
      { companyId: 'company-a', type: 'technical', question: 'What is the default HTTP port?', options: ['443', '80', '22', '21'], correctAnswer: 1 },
      { companyId: 'company-a', type: 'technical', question: 'Which one is a compiled language?', options: ['Python', 'Java', 'JavaScript', 'PHP'], correctAnswer: 1 },
      { companyId: 'company-a', type: 'technical', question: 'What is used to style web pages?', options: ['HTML', 'CSS', 'JavaScript', 'PHP'], correctAnswer: 1 },
      { companyId: 'company-a', type: 'technical', question: 'What is React?', options: ['Database', 'Framework', 'Library', 'Language'], correctAnswer: 2 },
      { companyId: 'company-a', type: 'technical', question: 'Which one is not a JS data type?', options: ['String', 'Number', 'Float', 'Boolean'], correctAnswer: 2 },

      // CODING (10)
      { companyId: 'company-a', type: 'coding', question: 'What is the output of 2 + "2" in JS?', options: ['4', '22', 'NaN', 'undefined'], correctAnswer: 1 },
      { companyId: 'company-a', type: 'coding', question: 'How to declare a constant in JS?', options: ['let', 'var', 'const', 'static'], correctAnswer: 2 },
      { companyId: 'company-a', type: 'coding', question: 'Which loop checks condition after execution?', options: ['for', 'while', 'do-while', 'foreach'], correctAnswer: 2 },
      { companyId: 'company-a', type: 'coding', question: 'Which keyword ends a function?', options: ['stop', 'return', 'exit', 'break'], correctAnswer: 1 },
      { companyId: 'company-a', type: 'coding', question: 'What is output of len("abc") in Python?', options: ['1', '2', '3', '4'], correctAnswer: 2 },
      { companyId: 'company-a', type: 'coding', question: 'Which is not a Python datatype?', options: ['list', 'int', 'float', 'real'], correctAnswer: 3 },
      { companyId: 'company-a', type: 'coding', question: 'How to comment in Python?', options: ['//', '#', '<!-- -->', '/* */'], correctAnswer: 1 },
      { companyId: 'company-a', type: 'coding', question: 'What is used for exponentiation in Python?', options: ['^', '**', '//', 'exp'], correctAnswer: 1 },
      { companyId: 'company-a', type: 'coding', question: 'Which operator checks equality in JS?', options: ['==', '=', '===', '!='], correctAnswer: 2 },
      { companyId: 'company-a', type: 'coding', question: 'What is the value of 3 * "hi"?', options: ['hihihi', 'hi hi hi', 'error', '3hi'], correctAnswer: 0 }
    ];
    questionsData.push(...companyAQuestions);

    // ------------------- Company B (10 per section, manually written)
    const companyBQuestions = [
      // APTITUDE
      { companyId: 'company-b', type: 'aptitude', question: 'What is 15% of 200?', options: ['25', '30', '35', '40'], correctAnswer: 1 },
      { companyId: 'company-b', type: 'aptitude', question: 'If x = 2 and y = 3, what is 2x + 3y?', options: ['12', '13', '16', '17'], correctAnswer: 2 },
      { companyId: 'company-b', type: 'aptitude', question: 'Which number is divisible by 9?', options: ['234', '423', '729', '101'], correctAnswer: 2 },
      { companyId: 'company-b', type: 'aptitude', question: 'Simplify: (3/5) + (2/5)', options: ['1', '5/10', '6/5', '2'], correctAnswer: 0 },
      { companyId: 'company-b', type: 'aptitude', question: 'Square root of 144?', options: ['10', '11', '12', '13'], correctAnswer: 2 },
      { companyId: 'company-b', type: 'aptitude', question: 'LCM of 6 and 8?', options: ['12', '18', '24', '36'], correctAnswer: 2 },
      { companyId: 'company-b', type: 'aptitude', question: 'Add: 2/3 + 1/6', options: ['1/2', '5/6', '3/6', '4/3'], correctAnswer: 1 },
      { companyId: 'company-b', type: 'aptitude', question: 'Solve: 10² - 25', options: ['75', '85', '90', '95'], correctAnswer: 0 },
      { companyId: 'company-b', type: 'aptitude', question: 'What is 25% of 80?', options: ['15', '20', '25', '30'], correctAnswer: 1 },
      { companyId: 'company-b', type: 'aptitude', question: 'Area of square with side 4?', options: ['16', '8', '12', '4'], correctAnswer: 0 },

      // TECHNICAL (same as before)
      { companyId: 'company-b', type: 'technical', question: 'What does CPU stand for?', options: ['Central Process Unit', 'Central Processing Unit', 'Computer Processing Unit', 'Central Power Unit'], correctAnswer: 1 },
      { companyId: 'company-b', type: 'technical', question: 'JS file extension?', options: ['.js', '.jsx', '.java', '.json'], correctAnswer: 0 },
      { companyId: 'company-b', type: 'technical', question: 'RAM is a type of:', options: ['Permanent Memory', 'Temporary Memory', 'ROM', 'Cache'], correctAnswer: 1 },
      { companyId: 'company-b', type: 'technical', question: 'Which is not a programming language?', options: ['Python', 'Java', 'HTML', 'C++'], correctAnswer: 2 },
      { companyId: 'company-b', type: 'technical', question: 'Default HTTP port?', options: ['80', '8080', '443', '21'], correctAnswer: 0 },
      { companyId: 'company-b', type: 'technical', question: 'HTML tag for image?', options: ['<pic>', '<img>', '<src>', '<media>'], correctAnswer: 1 },
      { companyId: 'company-b', type: 'technical', question: 'Full form of CSS?', options: ['Cascading Style Sheets', 'Creative Styling System', 'Cool Style Syntax', 'Central Style Service'], correctAnswer: 0 },
      { companyId: 'company-b', type: 'technical', question: 'Which is not a DBMS?', options: ['MySQL', 'Oracle', 'MongoDB', 'Chrome'], correctAnswer: 3 },
      { companyId: 'company-b', type: 'technical', question: 'Primary key in DB?', options: ['Unique ID', 'Foreign Key', 'Index', 'Field'], correctAnswer: 0 },
      { companyId: 'company-b', type: 'technical', question: 'OSI model has how many layers?', options: ['5', '6', '7', '8'], correctAnswer: 2 },

      // CODING (same pattern)
      { companyId: 'company-b', type: 'coding', question: '“===” in JS means?', options: ['Equal value', 'Equal type', 'Strict equality', 'Assignment'], correctAnswer: 2 },
      { companyId: 'company-b', type: 'coding', question: 'Valid variable name?', options: ['1var', 'var-name', 'varName', '@var'], correctAnswer: 2 },
      { companyId: 'company-b', type: 'coding', question: 'Which loop runs at least once?', options: ['for', 'while', 'do-while', 'foreach'], correctAnswer: 2 },
      { companyId: 'company-b', type: 'coding', question: 'Which keyword exits a loop?', options: ['exit', 'break', 'return', 'stop'], correctAnswer: 1 },
      { companyId: 'company-b', type: 'coding', question: 'Comment in Python?', options: ['//', '/* */', '#', '--'], correctAnswer: 2 },
      { companyId: 'company-b', type: 'coding', question: 'What is “typeof null”?', options: ['object', 'null', 'undefined', 'boolean'], correctAnswer: 0 },
      { companyId: 'company-b', type: 'coding', question: 'Function to print in Python?', options: ['console.log()', 'print()', 'printf()', 'echo'], correctAnswer: 1 },
      { companyId: 'company-b', type: 'coding', question: 'How to import module in Python?', options: ['import', 'include', 'require', 'use'], correctAnswer: 0 },
      { companyId: 'company-b', type: 'coding', question: 'JS string method to join?', options: ['split()', 'join()', 'concat()', 'merge()'], correctAnswer: 2 },
      { companyId: 'company-b', type: 'coding', question: 'Which is not a JS loop?', options: ['for', 'loop', 'while', 'do-while'], correctAnswer: 1 }
    ];
    questionsData.push(...companyBQuestions);
    // ------------------- Company C (5 per section)
    const companyCQuestions = [
      // APTITUDE
      { companyId: 'company-c', type: 'aptitude', question: 'What is 20% of 150?', options: ['25', '30', '35', '40'], correctAnswer: 1 },
      { companyId: 'company-c', type: 'aptitude', question: 'Simplify: 5 × (2 + 3)', options: ['10', '15', '20', '25'], correctAnswer: 3 },
      { companyId: 'company-c', type: 'aptitude', question: 'What is the cube root of 27?', options: ['2', '3', '4', '5'], correctAnswer: 1 },
      { companyId: 'company-c', type: 'aptitude', question: 'Next in series: 1, 4, 9, 16, ?', options: ['25', '36', '49', '64'], correctAnswer: 0 },
      { companyId: 'company-c', type: 'aptitude', question: 'How many degrees in a circle?', options: ['180', '360', '90', '270'], correctAnswer: 1 },

      // TECHNICAL
      { companyId: 'company-c', type: 'technical', question: 'What does URL stand for?', options: ['Uniform Resource Locator', 'Universal Remote Link', 'User Resource Link', 'Universal Resource Locator'], correctAnswer: 0 },
      { companyId: 'company-c', type: 'technical', question: 'Which one is not an OOP concept?', options: ['Encapsulation', 'Abstraction', 'Polymorphism', 'Compilation'], correctAnswer: 3 },
      { companyId: 'company-c', type: 'technical', question: 'Which one is a relational DB?', options: ['MongoDB', 'MySQL', 'Firebase', 'Neo4j'], correctAnswer: 1 },
      { companyId: 'company-c', type: 'technical', question: 'Full form of CSS?', options: ['Cascading Style Sheets', 'Creative Style System', 'Computer Style Syntax', 'Central Style Sheet'], correctAnswer: 0 },
      { companyId: 'company-c', type: 'technical', question: 'Which protocol sends email?', options: ['FTP', 'SMTP', 'HTTP', 'POP3'], correctAnswer: 1 },

      // CODING
      { companyId: 'company-c', type: 'coding', question: 'Output of: print(3 * "hi")?', options: ['hi hi hi', 'hihihi', 'error', '3hi'], correctAnswer: 1 },
      { companyId: 'company-c', type: 'coding', question: 'Which is a JS framework?', options: ['Django', 'React', 'Flask', 'Laravel'], correctAnswer: 1 },
      { companyId: 'company-c', type: 'coding', question: 'Operator for exponentiation in Python?', options: ['^', '**', '//', 'exp'], correctAnswer: 1 },
      { companyId: 'company-c', type: 'coding', question: 'Start a for loop in Python?', options: ['for(i=0;i<10;i++)', 'foreach x in range(10)', 'for x in range(10):', 'loop x in range(10)'], correctAnswer: 2 },
      { companyId: 'company-c', type: 'coding', question: 'Output of len("hello")?', options: ['4', '5', '6', 'error'], correctAnswer: 1 }
    ];
    questionsData.push(...companyCQuestions);

    // ------------------- Company D (5 per section)
    const companyDQuestions = [
      // APTITUDE
      { companyId: 'company-d', type: 'aptitude', question: 'If a = 5 and b = 2, what is a² + b²?', options: ['25', '29', '28', '27'], correctAnswer: 1 },
      { companyId: 'company-d', type: 'aptitude', question: 'Solve: 20 ÷ 5 + 3', options: ['6', '7', '8', '9'], correctAnswer: 1 },
      { companyId: 'company-d', type: 'aptitude', question: 'Simplify: (4/8) + (1/2)', options: ['1', '3/4', '7/8', '2'], correctAnswer: 0 },
      { companyId: 'company-d', type: 'aptitude', question: 'Which is a perfect square?', options: ['10', '12', '15', '16'], correctAnswer: 3 },
      { companyId: 'company-d', type: 'aptitude', question: 'What is the average of 4, 8, 12?', options: ['6', '8', '10', '12'], correctAnswer: 1 },

      // TECHNICAL
      { companyId: 'company-d', type: 'technical', question: 'Which is a frontend library?', options: ['React', 'Node.js', 'Express', 'MongoDB'], correctAnswer: 0 },
      { companyId: 'company-d', type: 'technical', question: 'What is DOM in JS?', options: ['Document Object Model', 'Data Object Map', 'Dynamic Object Mode', 'Doc Optimum Model'], correctAnswer: 0 },
      { companyId: 'company-d', type: 'technical', question: 'Which HTML tag defines a table row?', options: ['<row>', '<td>', '<tr>', '<th>'], correctAnswer: 2 },
      { companyId: 'company-d', type: 'technical', question: 'What is SQL used for?', options: ['Styling', 'Logic', 'Database queries', 'APIs'], correctAnswer: 2 },
      { companyId: 'company-d', type: 'technical', question: 'Which language is used to style pages?', options: ['HTML', 'CSS', 'JS', 'Python'], correctAnswer: 1 },

      // CODING
      { companyId: 'company-d', type: 'coding', question: 'Which symbol for comments in Python?', options: ['//', '#', '--', '/* */'], correctAnswer: 1 },
      { companyId: 'company-d', type: 'coding', question: 'What is a function in programming?', options: ['Loop', 'Condition', 'Reusable block of code', 'Variable'], correctAnswer: 2 },
      { companyId: 'company-d', type: 'coding', question: 'Which keyword defines a function in JS?', options: ['function', 'func', 'define', 'def'], correctAnswer: 0 },
      { companyId: 'company-d', type: 'coding', question: 'Which one is not a loop?', options: ['for', 'while', 'repeat', 'do-while'], correctAnswer: 2 },
      { companyId: 'company-d', type: 'coding', question: 'What is the output of print(len("abcde"))?', options: ['4', '5', '6', 'error'], correctAnswer: 1 }
    ];
    questionsData.push(...companyDQuestions);

    // ------------------- Save All Questions
    await Question.insertMany(questionsData);

    
    console.log('Company Login Credentials:');
    console.log('1. TechCorp Solutions - hr@techcorp.com : techcorp123');
    console.log('2. InnovateSoft - hr@innovatesoft.com : innovate123');
    console.log('3. DataDriven Inc - hr@datadriven.com : datadriven123');
    console.log('4. CodeMasters Ltd - hr@codemasters.com : codemasters123');
  } catch (error) {
    console.error(' Error starting database:', error);
  }
};

module.exports = seedDatabase;
