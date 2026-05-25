const db = require("./db");

db.serialize(() => {

  db.run(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT,
      email TEXT UNIQUE,
      password TEXT,
      role TEXT
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS exams (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT,
      course TEXT,
      duration INTEGER,
      status TEXT,
      start_time TEXT,
      end_time TEXT
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS questions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      exam_id INTEGER,
      question TEXT,
      option_a TEXT,
      option_b TEXT,
      option_c TEXT,
      option_d TEXT,
      correct_answer TEXT
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS exam_attempts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      exam_id INTEGER,
      student_id INTEGER,
      score INTEGER,
      status TEXT,
      started_at TEXT,
      submitted_at TEXT
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS student_answers (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      attempt_id INTEGER,
      question_id INTEGER,
      selected_answer TEXT,
      is_correct INTEGER
    )
  `);

  db.run(`
    CREATE TABLE IF NOT EXISTS proctoring_logs (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      attempt_id INTEGER,
      student_id INTEGER,
      message TEXT,
      created_at TEXT
    )
  `);

  console.log("Database Tables Created");

});