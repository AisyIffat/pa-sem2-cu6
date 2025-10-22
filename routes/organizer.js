/*
    instruction: setup the routes for the organizer entity according to the following requirements:
    - `GET /organizers`: List all organizers
    - `GET /organizers/:id`: Get a specific organizer by its id
    - `POST /organizers`: Add a new organizer
    - `PUT /organizers/:id`: Update an organizer
    - `DELETE /organizers/:id`: Delete an organizer
*/

const express = require("express");
const router = express.Router();

const {
    getOrganizers,
    getOrganizer,
    addNewOrganizer,
    updateOrganizer,
    deleteOrganizer,
} = require("../controllers/organizer");

// GET /products - list all the products
router.get("/", async (req, res) => {
    const name = req.query.name;
    const bio = req.query.bio;
    const contact = req.query.contact;
    const organizers = await getOrganizers(name, bio, contact);    
    res.status(200).send(organizers);
});

// GET /products/:id - get a specific product
router.get("/:id", async (req, res) => {
    // retrieve id from params
    const id = req.params.id;
    const organizer = await getOrganizer(id);
    res.send(organizer);
});

router.post("/", async (req, res) => {
    try {
        const name = req.body.name;
        const bio = req.body.bio;
        const contact = req.body.contact;

        // check error - make sure all the fields are not empty
        if ( !name || !bio || !contact ) {
            res.status(400).send({
                message: "All the fields are required",
            });
        }
        res
            .status(200)
            // short hand
            .send(await addNewOrganizer(name, bio, contact));
    } catch (error) {
        console.log(error);
        res.status(400).send({ message: "Unknown error" });
    }
});

// PUT /products/68941f1bcef7f0dcfa6a9a4b - update product
router.put("/:id", async (req, res) => {
    try {
        const id = req.params.id; // id of the product
        const name = req.body.name;
        const bio = req.body.bio;
        const contact = req.body.contact;

        // check error - make sure all the fields are not empty
        if ( !name || !bio || !contact ) {
            res.status(400).send({
                message: "All the fields are required",
            });
        }

        res
            .status(200)
            .send(
                await updateOrganizer(id, name, bio, contact)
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

        await deleteOrganizer(id);

        res.status(200).send({
            message: `Product with the ID of ${id} has been deleted`,
        });
    } catch (error) {
        console.log(error);
        res.status(400).send({ message: "Unknown error" });
    }
});

module.exports = router;