const express = require("express");

const db = require("../database/db");

const router = express.Router();

router.post("/logs", (req, res) => {

  const {
    attempt_id,
    student_id,
    message,
  } = req.body;

  db.run(
    `
    INSERT INTO proctoring_logs
    (
      attempt_id,
      student_id,
      message,
      created_at
    )
    VALUES(?,?,?,?)
    `,
    [
      attempt_id,
      student_id,
      message,
      new Date().toISOString(),
    ],

    function (err) {

      if (err) {
        return res.status(400).json({
          message: err.message,
        });
      }

      res.json({
        message: "Log Saved Successfully",
      });

    }
  );

});

module.exports = router;