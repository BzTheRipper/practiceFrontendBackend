const express = require('express');
const app = express();
const dotenv = require('dotenv').config();
const TheJokes = require("./jokesShow.js");

// app.get('/', (req, res) => {
//     res.send("Server is ready");
// });

// get a list of 5 jokes

app.get('/jokes', TheJokes);


const port = process.env.PORT;

app.listen(port, () =>{
    console.log(`Server at http://localhost:${port}`);
});