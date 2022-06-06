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
})
  .post(jsonParser, (req, res, next) => {
    const { email, password } = req.body;
    if (!(email && password)) {
      res.status(400).send("All input is required");
    }
    const user = await AuthService.findOne({ email });
    if (user && (await bcrpt.compare(password, user.password))) {
      const token = jwt.sign(
        { id: user.id, email },
        process.env.TOKEN_KEY,
        { expiresIn: "2h", }
      )
    };
    user.token = token;
    res.status(200).json(user);
  
  })
module.exports = authRouter;
