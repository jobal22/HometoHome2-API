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
//   .post(jsonParser, (req, res, next) => {
//     const {
//       team,
//       team_leader,
//       number,
//       street,
//       apt,
//       city,
//       state,
//       zip,
//       name,
//       email,
//       gospelpresentation,
//       newsalvations,
//       follow_up,
//       notes,
//     } = req.body;
//     const newAddress = {
//       team,
//       team_leader,
//       number,
//       street,
//       apt,
//       city,
//       state,
//       zip,
//       name,
//       email,
//       gospelpresentation,
//       newsalvations,
//       follow_up,
//       notes,
//     };

//     for (const field of ["number", "street", "city", "state"]) {
//       if (!newAddress[field]) {
//         logger.error(`${field} is required`);
//         return res.status(400).send(`'${field}' is required`);
//       }
//     }

//     AuthService.insertAddress(req.app.get("db"), newAddress)
//       // provides selected reading plan, as well as, an interactive comprehensive reading quiz.
//       .then((address) => {
//         res.status(201).location(`addresses/${address.id}`).json(address);
//       })
//       .catch(next);
//   });

// authRouter
//   .route("/:addressId")
//   .all((req, res, next) => {
//     AuthService.getById(req.app.get("db"), req.params.addressId)
//       .then((address) => {
//         if (!address) {
//           return res.status(404).json({
//             error: { message: `Address doesn't exist` },
//           });
//         }
//         res.address = address;
//         next();
//       })
//       .catch(next);
//   })

//   .get((req, res, next) => {
//     const knexInstance = req.app.get("db");
//     AuthService.getById(knexInstance, req.params.addressId)
//       .then((address) => {
//         if (!address) {
//           return res.status(404).json({
//             error: { message: `Address doesn't exist` },
//           });
//         }
//         res.json(address);
//       })
//       .catch(next);
//   })

//   .delete((req, res, next) => {
//     AuthService.deleteAddress(req.app.get("db"), req.params.addressId)
//       .then((numRowsAffected) => {
//         res.status(204).end();
//       })
//       .catch(next);
//   })

//   .patch(jsonParser, (req, res, next) => {
//     const {
//       team,
//       team_leader,
//       number,
//       street,
//       apt,
//       city,
//       state,
//       zip,
//       name,
//       email,
//       gospelpresentation,
//       newsalvations,
//       follow_up,
//       notes,
//     } = req.body;
//     const addressToUpdate = {
//       team,
//       team_leader,
//       number,
//       street,
//       apt,
//       city,
//       state,
//       zip,
//       name,
//       email,
//       gospelpresentation,
//       newsalvations,
//       follow_up,
//       notes,
//     };

//     AuthService.updateAddress(
//       req.app.get("db"),
//       req.params.addressId,
//       addressToUpdate
//     )
//       .then((numRowsAffected) => {
//         res.status(204).end();
//       })
//       .catch(next);
//   });

module.exports = authRouter;
