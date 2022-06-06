const express = require("express");
const AuthService = require("./auth-service");
const logger = require("../logger");
// const authToken = require("../middleware/authenticateToken");

const authRouter = express.Router();
const jsonParser = express.json();

authRouter.route("/users").get((req, res, next) => {
  const knexInstance = req.app.get("db");
  AuthService.getAllUsers(knexInstance)
    .then((users) => {
      res.json(users);
    })
    .catch(next);
});
// .post("/register", async (req, res) => {
//   // Our register logic starts here
//   try {
//     // Get user input
//     const { first_name, last_name, email, password } = req.body;

//     // Validate user input
//     if (!(email && password && first_name && last_name)) {
//       res.status(400).send("All input is required");
//     }

//     // check if user already exist
//     // Validate if user exist in our database
//     const oldUser = await User.findOne({ email });

//     if (oldUser) {
//       return res.status(409).send("User Already Exist. Please Login");
//     }

//     //Encrypt user password
//     encryptedPassword = await bcrypt.hash(password, 10);

//     // Create user in our database
//     const user = await User.create({
//       first_name,
//       last_name,
//       email: email.toLowerCase(), // sanitize: convert email to lowercase
//       password: encryptedPassword,
//     });

//     // Create token
//     const token = jwt.sign(
//       { user_id: user._id, email },
//       process.env.TOKEN_KEY,
//       {
//         expiresIn: "2h",
//       }
//     );
//     // save user token
//     user.token = token;

//     // return new user
//     AuthService.insertAddress(req.app.get("db"), user);
//     res.status(201).json(user);
//   } catch (err) {
//     console.log(err);
//   }
//   // Our register logic ends here
// });

module.exports = authRouter;
