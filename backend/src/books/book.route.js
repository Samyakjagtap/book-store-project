const express = require('express');
const router = express.Router();

//post = when submit something frontend to database
//get = when get something from database
//put/patch = when edit or update something in database
//delete = when delete something from database

//post a book\

router.post("/create-book", async (req, res) => {
    console.log(req.body)
});

module.exports = router;