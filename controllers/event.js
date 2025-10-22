/*
    Instruction: setup the event controller with the following functions:
    - getEvents - Retrieve all events (use `populate()` to get organizer details)
    - getEvent - Retrieve a specific event (use `populate()` to get organizer details)
    - AddNewEvent - Add a new event
    - updateEvent - Update an event
    - deleteEvent - Delete an event
*/
const Event = require("../models/event");

async function getEvents(category, sortBy = "date", sort = "asc", page = 1, limit = 10) {
  /// create a container for filter
  let filter = {};
  if (category) {
    filter.category = category;
  }

  const sortField = sortBy === "title" ? "title" : "date";

  const sortOrder = sort === "desc" ? -1 : 1;

  // load the shows data from MongoDB
  const events = await Event.find(filter)
    .populate("organizer")
    .sort({ [sortField] : sortOrder })
    .skip((page - 1) * limit)
    .limit(limit);
  return events;
}

async function getEvent(id) {
  // load the show data
  const event = await Event.findById(id);
  return event;
}

async function addEvent(
  title,
  organizer,
  date,
  location,
  category,
  description
) {
  // create new show
  const newEvent = new Event({
    title,
    organizer,
    date,
    location,
    category,
    description,
  });
  // save the new show into mongodb
  return await newEvent.save(); // clicking the "save" button
}

async function updateEvent(
  id,
  title,
  organizer,
  date,
  location,
  category,
  description
) {
  return await Event.findByIdAndUpdate(
    id,
    {
      title,
      organizer,
      date,
      location,
      category,
      description,
    },
    {
      new: true, // return the updated data
    }
  );
}

async function deleteEvent(id) {
  // delete the movie
  await Event.findByIdAndDelete(id);
}

module.exports = {
  getEvents,
  getEvent,
  addEvent,
  updateEvent,
  deleteEvent,
};
