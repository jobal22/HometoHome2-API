const express = require("express");
const AuthService = require("./auth-service");
const logger = require("../logger");
// const authToken = require("../middleware/authenticateToken");
const jwt = require("jsonwebtoken");

const authRouter = express.Router();
const jsonParser = express.json();

authRouter.route("/").get((req, res, next) => {
  const knexInstance = req.app.get("db");
  AuthService.getAllUsers(knexInstance)
    .then((users) => {
      res.json(users);
    })
    .catch(next);
});
authRouter.route("/login").post(async (req, res) => {
  const { username, password } = req.body;
  try {
    const data = await Database_URL.query(
      `SELECT * FROM users WHERE email= $1;`,
      [email]
    ); //Verifying if the user exists in the database
    const user = data.rows;
    if (user.length === 0) {
      res.status(400).json({
        error: "User is not registered, Sign Up first",
      });
    } else {
      bcrypt.compare(password, user[0].password, (err, result) => {
        //Comparing the hashed password
        if (err) {
          res.status(500).json({
            error: "Server error",
          });
        } else if (result === true) {
          //Checking if credentials match
          const token = jwt.sign(
            {
              username: username,
            },
            process.env.SECRET_KEY
          );
          res.status(200).json({
            message: "User signed in!",
            token: token,
          });
        } else {
          //Declaring the errors
          if (result != true)
            res.status(400).json({
              error: "Enter correct password!",
            });
        }
      });
    }
  } catch (err) {
    console.log(err);
    res.status(500).json({
      error: "Database error occurred while signing in!", //Database connection error
    });
  }
});

module.exports = authRouter;
