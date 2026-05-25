const sqlite3 =
  require("sqlite3").verbose();

const path = require("path");

const dbPath = path.resolve(
  __dirname,
  "./examshield.db"
);

const db = new sqlite3.Database(
  dbPath,
  (err) => {

    if (err) {

      console.log(err.message);

    } else {

      console.log(
        "SQLite Connected Successfully"
      );

    }

  }
);

db.serialize(() => {

  // USERS TABLE

  db.run(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      email TEXT UNIQUE,
      password TEXT,
      role TEXT
    )
  `);

  // EXAMS TABLE

  db.run(`
    CREATE TABLE IF NOT EXISTS exams (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT,
      course TEXT,
      duration INTEGER,
      status TEXT
    )
  `);

  // QUESTIONS TABLE

  db.run(`
    CREATE TABLE IF NOT EXISTS questions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      exam_id INTEGER,
      question TEXT,
      option1 TEXT,
      option2 TEXT,
      option3 TEXT,
      option4 TEXT,
      correct_answer TEXT
    )
  `);

  // EXAM ATTEMPTS

  db.run(`
    CREATE TABLE IF NOT EXISTS exam_attempts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      exam_id INTEGER,
      student_id INTEGER,
      status TEXT,
      score INTEGER
    )
  `);

  // PROCTORING LOGS

  db.run(`
    CREATE TABLE IF NOT EXISTS proctoring_logs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      exam_id INTEGER,
      student_id INTEGER,
      activity TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // INSERT DEFAULT EXAM

  db.get(
    "SELECT * FROM exams WHERE id = 1",
    (err, row) => {

      if (!row) {

        db.run(`
          INSERT INTO exams
          (title, course, duration, status)
          VALUES
          (
            'Frontend Assessment',
            'ReactJS',
            1,
            'Active'
          )
        `);

      }

    }
  );

  // CHECK QUESTIONS EXIST

  db.get(
    "SELECT COUNT(*) as count FROM questions",
    (err, row) => {

      if (row.count === 0) {

        const questions = [

          [
            1,
            'Which company developed ReactJS?',
            'Google',
            'Facebook',
            'Microsoft',
            'Amazon',
            'Facebook'
          ],

          [
            1,
            'What does CSS stand for?',
            'Computer Style Sheets',
            'Creative Style Sheets',
            'Cascading Style Sheets',
            'Colorful Style Sheets',
            'Cascading Style Sheets'
          ],

          [
            1,
            'Which hook is used for state in React?',
            'useFetch',
            'useState',
            'useEffect',
            'useData',
            'useState'
          ],

          [
            1,
            'Node.js runtime is built on?',
            'Chrome V8 Engine',
            'Firefox Engine',
            'Safari Engine',
            'Edge Engine',
            'Chrome V8 Engine'
          ],

          [
            1,
            'Which database are you using in this project?',
            'MongoDB',
            'MySQL',
            'SQLite',
            'Firebase',
            'SQLite'
          ]

        ];

        const stmt = db.prepare(`
          INSERT INTO questions
          (
            exam_id,
            question,
            option1,
            option2,
            option3,
            option4,
            correct_answer
          )
          VALUES (?, ?, ?, ?, ?, ?, ?)
        `);

        questions.forEach((q) => {

          stmt.run(q);

        });

        stmt.finalize();

        console.log(
          "Questions Seeded Successfully"
        );

      }

    }
  );

});

module.exports = db;