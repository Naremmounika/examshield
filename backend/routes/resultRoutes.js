const express = require("express");

const db = require("../database/db");

const router = express.Router();

router.get("/:studentId", (req, res) => {

  const studentId = req.params.studentId;

  db.all(
    `
    SELECT
      exam_attempts.id,
      exams.title,
      exam_attempts.score,
      exam_attempts.status,
      exam_attempts.started_at,
      exam_attempts.submitted_at
    FROM exam_attempts
    JOIN exams
    ON exam_attempts.exam_id = exams.id
    WHERE exam_attempts.student_id = ?
    `,
    [studentId],

    (err, rows) => {

      if (err) {
        return res.status(400).json({
          message: err.message,
        });
      }

      res.json(rows);

    }
  );

});

module.exports = router;