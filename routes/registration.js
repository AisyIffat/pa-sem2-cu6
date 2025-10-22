/*
    instruction: This file defines the routes for managing event registrations.
    - `GET /registrations?event=xxx`: Get all registrations for a specific event
    - `POST /registrations`: Create a new registration for an event
*/
const express = require("express");
const router = express.Router();

const {
  getRegistrations,
  addRegistration,
} = require("../controllers/registration");

// GET /products - list all the products
router.get("/", async (req, res) => {
  const event = req.query.event;
  const id = req.params.id;

  if (!event) {
    res.status(400).send({
      message: "Missing Event ID",
    });
  }

  const registrations = await getRegistrations(event, id);
  res.status(200).send(registrations);
});

router.post("/", async (req, res) => {
  try {
    const event = req.body.event;
    const name = req.body.name;
    const email = req.body.email;
    const phone = req.body.phone;
    const registrationDate = req.body.registrationDate;

    // check error - make sure all the fields are not empty
    if (!event || !name || !email || !phone) {
      res.status(400).send({
        message: "All the fields are required",
      });
    }
    res
      .status(200)
      // short hand
      .send(await addRegistration(event, name, email, phone, registrationDate));
  } catch (error) {
    console.log(error);
    res.status(400).send({ message: error.message });
  }
});

module.exports = router;
