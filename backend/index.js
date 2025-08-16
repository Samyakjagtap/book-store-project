const express = require('express')
const app = express()

const mongoose = require('mongoose');

const port = process.env.PORT || 5000;
require('dotenv').config()

// ASFe5zc15lH1gdLS


async function main() {
  await mongoose.connect(process.env.DB_URL);
  app.use('/', (req, res) => {
    res.send('Book Server')
  })

}

main().then(() => console.log("Mongo db connect succesfully")).catch(err => console.log(err));

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
