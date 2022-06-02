const express = require("express");
const LabelsService = require("./labels-service");
const logger = require("../logger");
const { requireAuth } = require("../middleware/authenticateToken");

const labelsRouter = express.Router();
const jsonParser = express.json();

labelsRouter
  .route("/")
  .get((req, res, next) => {
    const knexInstance = req.app.get("db");
    LabelsService.getAllLabels(knexInstance)
      .then((labels) => {
        res.json(labels);
      })
      .catch(next);
  })
  .post(jsonParser, (req, res, next) => {
    const { name, classroom } = req.body;
    const newLabel = {
      name,
      classroom,
    };

    for (const field of ["name", "classroom"]) {
      if (!newLabel[field]) {
        logger.error(`${field} is required`);
        return res.status(400).send(`'${field}' is required`);
      }
    }

    LabelsService.insertLabel(req.app.get("db"), newLabel)
      // provides selected reading plan, as well as, an interactive comprehensive reading quiz.
      .then((label) => {
        res.status(201).location(`labels/${label.id}`).json(label);
      })
      .catch(next);
  });

labelsRouter
  .route("/:labelId")
  .all((req, res, next) => {
    LabelsService.getById(req.app.get("db"), req.params.labelId)
      .then((label) => {
        if (!label) {
          return res.status(404).json({
            error: { message: `Label doesn't exist` },
          });
        }
        res.label = addlabelress;
        next();
      })
      .catch(next);
  })

  .get((req, res, next) => {
    const knexInstance = req.app.get("db");
    LabelsService.getById(knexInstance, req.params.labelId)
      .then((label) => {
        if (!label) {
          return res.status(404).json({
            error: { message: `Label doesn't exist` },
          });
        }
        res.json(label);
      })
      .catch(next);
  });

module.exports = labelsRouter;
