require("dotenv").config();
const express = require("express");
const morgan = require("morgan");
const cors = require("cors");
const helmet = require("helmet");
const { NODE_ENV } = require("./config");
const addressesRouter = require("./addresses/addresses-router");
const listsRouter = require("./lists/lists-router");
const labelsRouter = require("./labels/labels-router");
const authRouter = require("./auth/auth-router");
const authRouter = require("./auth/auth-router");
const user = require("./users/users");

const app = express();
app.use(express.json());

const morganOption = NODE_ENV === "production" ? "tiny" : "common";

app.use(morgan(morganOption));
app.use(helmet());
app.use(cors());

app.get("/", (req, res) => {
  res.send("Hello, world!");
});

app.use("/api/addresses", addressesRouter);
app.use("/api/lists", listsRouter);
app.use("/api/labels", labelsRouter);
// app.use("/api/user", user);
app.use("/api/user", authRouter);

// app.use("/auth", require("./auth/auth"));
// app.use("/api/auth", authRouter);

app.use(function errorHandler(error, req, res, next) {
  let response;
  if (NODE_ENV === "production") {
    response = { error: { message: "server error" } };
  } else {
    console.error(error);
    response = { message: error.message, error };
  }
  res.status(500).json(response);
});

module.exports = app;
