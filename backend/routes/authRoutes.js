const express = require("express");
const bcrypt = require("bcryptjs");

const db = require("../database/db");

const router = express.Router();

router.post("/register", async (req, res) => {

  const { name, email, password, role } = req.body;

  const hashedPassword = await bcrypt.hash(password, 10);

  db.run(
    `
    INSERT INTO users(name,email,password,role)
    VALUES(?,?,?,?)
    `,
    [name, email, hashedPassword, role],

    function (err) {

      if (err) {
        return res.status(400).json({
          message: err.message,
        });
      }

      res.json({
        message: "User Registered Successfully",
      });

    }
  );

});
const jwt = require("jsonwebtoken");

router.post("/login", (req, res) => {

  const { email, password } = req.body;

  db.get(
    `
    SELECT * FROM users WHERE email = ?
    `,
    [email],

    async (err, user) => {

      if (!user) {
        return res.status(400).json({
          message: "User Not Found",
        });
      }

      const isMatch = await bcrypt.compare(
        password,
        user.password
      );

      if (!isMatch) {
        return res.status(400).json({
          message: "Invalid Password",
        });
      }

      const token = jwt.sign(
        {
          id: user.id,
          role: user.role,
        },
        "secretkey"
      );

      res.json({
        token,
        user,
      });

    }
  );

});

module.exports = router;