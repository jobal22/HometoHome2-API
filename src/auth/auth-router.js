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

module.exports = authRouter;
