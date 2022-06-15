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
authRouter.route("/register").post(async (req, res) => {
  const { first_name, last_name, email, username, password } = req.body;
  try {
    const data = await AuthService.query(
      `SELECT * FROM users WHERE username= $1;`,
      [username]
    ); //Checking if user already exists
    const arr = data.rows;
    if (arr.length != 0) {
      return res.status(400).json({
        error: "username already there, No need to register again.",
      });
    } else {
      bcrypt.hash(password, 10, (err, hash) => {
        if (err)
          res.status(err).json({
            error: "Server error",
          });
        const user = {
          first_name,
          last_name,
          email,
          username,
          password: hash,
        };
        var flag = 1; //Declaring a flag

        //Inserting data into the database

        AuthService.query(
          `INSERT INTO users (first_name, last_name, email, username, password) VALUES ($1,$2,$3,$4);`,
          [
            user.first_name,
            user.lastst_name,
            user.email,
            user.username,
            user.password,
          ],
          (err) => {
            if (err) {
              flag = 0; //If user is not inserted is not inserted to database assigning flag as 0/false.
              console.error(err);
              return res.status(500).json({
                error: "Database error",
              });
            } else {
              flag = 1;
              res
                .status(200)
                .send({ message: "User added to database, not verified" });
            }
          }
        );
        if (flag) {
          const token = jwt.sign(
            //Signing a jwt token
            {
              email: user.username,
            },
            process.env.SECRET_KEY
          );
        }
      });
    }
  } catch (err) {
    console.log(err);
    res.status(500).json({
      error: "Database error while registring user!", //Database connection error
    });
  }
});
authRouter.route("/login").all(async (req, res, next) => {
  const { username, password } = req.body;
  try {
    await AuthService.getByUsername(username)
      .then((username) => {
        if (!username) {
          return res.status(404).json({
            error: { message: `Username doesn't exist` },
          });
        }
        res.username = username;
        next();
      })
      .catch(next);
  } catch (err) {
    console.log(err);
    res.status(500).json({
      error: "DOUG!", //Database connection error
    });
  }
});

//     const data = await AuthService.query(
//       `SELECT * FROM users WHERE username= $1;`,
//       [username]
//     ); //Verifying if the user exists in the database
//     const user = data.rows;
//     if (user.length === 0) {
//       res.status(400).json({
//         error: "User is not registered, Sign Up first",
//       });
//     } else {
//       bcrypt.compare(password, user[0].password, (err, result) => {
//         //Comparing the hashed password
//         if (err) {
//           res.status(500).json({
//             error: "Server error",
//           });
//         } else if (result === true) {
//           //Checking if credentials match
//           const token = jwt.sign(
//             {
//               username: username,
//             },
//             process.env.SECRET_KEY
//           );
//           res.status(200).json({
//             message: "User signed in!",
//             token: token,
//           });
//         } else {
//           //Declaring the errors
//           if (result != true)
//             res.status(400).json({
//               error: "Enter correct password!",
//             });
//         }
//       });
//     }
//   } catch (err) {
//     console.log(err);
//     res.status(500).json({
//       error: "Database error occurred while signing in!", //Database connection error
//     });
//   }
// });

module.exports = authRouter;
