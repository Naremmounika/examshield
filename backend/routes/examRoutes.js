const express = require("express");

const router = express.Router();

const db = require("../database/db");


// GET ALL EXAMS

router.get("/", (req, res) => {

  db.all(
    "SELECT * FROM exams",
    [],
    (err, rows) => {

      if (err) {
        return res.status(500).json({
          error: err.message,
        });
      }

      res.json(rows);

    }
  );

});


// GET QUESTIONS

router.get(
  "/:id/questions",
  (req, res) => {

    const examId =
      req.params.id;

    db.all(
      `
      SELECT *
      FROM questions
      WHERE exam_id = ?
      `,
      [examId],

      (err, rows) => {

        if (err) {

          return res.status(500).json({
            error: err.message,
          });

        }

        res.json(rows);

      }
    );

});


// START EXAM

router.post(
  "/:id/start",
  (req, res) => {

    const examId =
      req.params.id;

    const student_id = 1;

    db.run(
      `
      INSERT INTO exam_attempts
      (
        exam_id,
        student_id,
        status,
        score
      )
      VALUES (?, ?, ?, ?)
      `,
      [
        examId,
        student_id,
        "Active",
        0,
      ],

      function (err) {

        if (err) {

          return res.status(500).json({
            error: err.message,
          });

        }

        res.json({
          message:
            "Exam Started",

          attempt_id:
            this.lastID,
        });

      }
    );

});


// SUBMIT EXAM

router.post(
  "/:id/submit",
  (req, res) => {

    console.log(req.body);

    const {
      attempt_id,
      answers,
    } = req.body;

    db.all(
      `
      SELECT *
      FROM questions
      WHERE exam_id = ?
      `,
      [req.params.id],

      (err, questions) => {

        if (err) {

          return res.status(500).json({
            error: err.message,
          });

        }

        let score = 0;

        questions.forEach(
          (question) => {

            if (
              answers[
                question.id
              ] ===
              question.correct_answer
            ) {

              score++;

            }

        });

        db.run(
          `
          UPDATE exam_attempts
          SET
          status = ?,
          score = ?
          WHERE id = ?
          `,
          [
            "Submitted",
            score,
            attempt_id,
          ],

          function (err) {

            if (err) {

              return res.status(500).json({
                error: err.message,
              });

            }

            res.json({
              message:
                "Exam Submitted",

              score,
            });

          }
        );

      }
    );

});
// ANALYTICS DASHBOARD

router.get("/dashboard/exams", (req, res) => {

  db.all(
    `
    SELECT 
      e.id,
      e.title,
      COUNT(a.id) as total_attempts,
      AVG(a.score) as avg_score,
      MAX(a.score) as top_score
    FROM exams e
    LEFT JOIN exam_attempts a
    ON e.id = a.exam_id
    GROUP BY e.id
    `,
    [],
    (err, rows) => {

      if (err) {

        return res.status(500).json({
          error: err.message,
        });

      }

      res.json(rows);

    }
  );

});

module.exports = router;