const express = require("express");

const user = express.Router();

const { register } = require("./register");

const { login } = require("./login");

user.post("/register", register); //POST request to register the user

user.post("/login", login); // POST request to login the user

module.exports = user;
