const express = require("express");
const GuestsService = require("./guests-service");
const logger = require("../logger");

const guestsRouter = express.Router();
const jsonParser = express.json();

guestsRouter
  .route("/")
  .get((req, res, next) => {
    const knexInstance = req.app.get("db");
    GuestsService.getAllGuests(knexInstance)
      .then((guests) => {
        res.json(guests);
      })
      .catch(next);
  })
  .post(jsonParser, (req, res, next) => {
    const { namefirst, namelast, phone, email, purpose, notes, created_at } =
      req.body;
    const newGuest = {
      namefirst,
      namelast,
      phone,
      email,
      purpose,
      notes,
      created_at,
    };

    for (const field of ["namefirst", "namelast", "purpose"]) {
      if (!newGuest[field]) {
        logger.error(`${field} is required`);
        return res.status(400).send(`'${field}' is required`);
      }
    }

    GuestsService.insertGuest(req.app.get("db"), newGuest)
      // provides selected reading plan, as well as, an interactive comprehensive reading quiz.
      .then((guest) => {
        res.status(201).location(`guests/${guest.id}`).json(guest);
      })
      .catch(next);
  });

guestsRouter
  .route("/:guestId")
  .all((req, res, next) => {
    GuestsService.getById(req.app.get("db"), req.params.guestId)
      .then((guest) => {
        if (!guest) {
          return res.status(404).json({
            error: { message: `Guest doesn't exist` },
          });
        }
        res.guest = guest;
        next();
      })
      .catch(next);
  })

  .get((req, res, next) => {
    const knexInstance = req.app.get("db");
    GuestsService.getById(knexInstance, req.params.guestId)
      .then((guest) => {
        if (!guest) {
          return res.status(404).json({
            error: { message: `Guest doesn't exist` },
          });
        }
        res.json(guest);
      })
      .catch(next);
  })

  .delete((req, res, next) => {
    GuestsService.deleteGuest(req.app.get("db"), req.params.guestId)
      .then((numRowsAffected) => {
        res.status(204).end();
      })
      .catch(next);
  })

  .patch(jsonParser, (req, res, next) => {
    const { namefirst, namelast, phone, email, purpose, notes, created_at } =
      req.body;
    const guestToUpdate = {
      namefirst,
      namelast,
      phone,
      email,
      purpose,
      notes,
      created_at,
    };

    GuestsService.updateGuest(
      req.app.get("db"),
      req.params.guestId,
      guestToUpdate
    )
      .then((numRowsAffected) => {
        res.status(204).end();
      })
      .catch(next);
  });

module.exports = guestsRouter;
