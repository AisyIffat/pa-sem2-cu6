/*
    instruction: setup the controller functions to handle event registrations
    - getRegistrationsByEvent - Retrieve all registrations for a specific event (use `populate()` to get event details)
    - createRegistration - Create a new registration for an event (ensure no duplicate registrations for the same email and event)
*/
const Registration = require("../models/registration");

async function getRegistrations(event, id) {
  /// create a container for filter
  let filter = {};
  if (event) {
    filter.event = event;
  }

  // load the shows data from MongoDB
  return await Registration.findById(event, id).populate("event");
}

async function addRegistration(event, name, email, phone, registrationDate) {
  const emailExists = await Registration.findOne({ email: email });
  if (emailExists) {
    throw new Error(
      "Email already exists."
    );
  }
  // create new show
  const newRegistration = new Registration({
    event,
    name,
    email,
    phone,
    registrationDate,
  });
  // save the new show into mongodb
  return await newRegistration.save(); // clicking the "save" button
}

module.exports = {
  getRegistrations,
  addRegistration,
};
