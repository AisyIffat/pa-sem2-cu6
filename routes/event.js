/*
    instruction: setup the event routes according to the following requirements:
    - `GET /events`: List all events with sorting, pagination and filtering
    - `GET /events/:id`: Get a specific event by its id
    - `POST /events`: Add a new event
    - `PUT /events/:id`: Update an event
    - `DELETE /events/:id`: Delete an event
*/
/* INSTRUCTION: setup the categories router here */
const express = require("express");
const router = express.Router();

const {
    getEvents,
    getEvent,
    addEvent,
    updateEvent,
    deleteEvent,
} = require("../controllers/event");

// GET /products - list all the products
router.get("/", async (req, res) => {
    const category = req.query.category;
    const sortBy = req.query.sortBy;
    const sort = req.query.sort;
    const page = req.query.page;
    const limit = req.query.limit;
    const products = await getEvents(category, sortBy, sort, page, limit);    
    res.status(200).send(products);
});

// GET /products/:id - get a specific product
router.get("/:id", async (req, res) => {
    // retrieve id from params
    const id = req.params.id;
    const product = await getEvent(id);
    res.send(product);
});

router.post("/", async (req, res) => {
    try {
        const title = req.body.title;
        const organizer = req.body.organizer;
        const date = req.body.date;
        const location = req.body.location;
        const category = req.body.category;
        const description = req.body.description;

        // check error - make sure all the fields are not empty
        if ( !title || !organizer || !date || !location ) {
            res.status(400).send({
                message: "All the fields are required",
            });
        }
        res
            .status(200)
            // short hand
            .send(await addEvent(title, organizer, date, location, category, description));
    } catch (error) {
        console.log(error);
        res.status(400).send({ message: error.message });
    }
});

// PUT /products/68941f1bcef7f0dcfa6a9a4b - update product
router.put("/:id", async (req, res) => {
    try {
        const id = req.params.id; // id of the product
        const title = req.body.title;
        const organizer = req.body.organizer;
        const date = req.body.date;
        const location = req.body.location;
        const category = req.body.category;
        const description = req.body.description;

        // check error - make sure all the fields are not empty
        if ( !title || !organizer || !date || !location ) {
            res.status(400).send({
                message: "All the fields are required",
            });
        }

        res
            .status(200)
            .send(
                await updateEvent(id, title, organizer, date, location, category, description)
            );
    } catch (error) {
        console.log(error);
        res.status(400).send({ message: "Unknown error" });
    }
});

// DELETE /products/68941f1bcef7f0dcfa6a9a4b - delete product
router.delete("/:id", async (req, res) => {
    try {
        const id = req.params.id;

        await deleteEvent(id);

        res.status(200).send({
            message: `Product with the ID of ${id} has been deleted`,
        });
    } catch (error) {
        console.log(error);
        res.status(400).send({ message: "Unknown error" });
    }
});

module.exports = router;