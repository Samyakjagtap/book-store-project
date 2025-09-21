const express = require('express');
const Book = require('./book.model');
const { postABook, getAllBooks, getSingleBook, UpdateBook, deleteABook } = require('./book.controller');
const router = express.Router();

//post = when submit something frontend to database
//get = when get something from database
//put/patch = when edit or update something in database
//delete = when delete something from database

//post a book
router.post("/create-book", postABook);

// get all books
router.get("/", getAllBooks);

// get a single book
router.get("/:id", getSingleBook);

// update a book
router.put("/edit/:id", UpdateBook);

// delete a book
router.delete("/:id", deleteABook);

module.exports = router;