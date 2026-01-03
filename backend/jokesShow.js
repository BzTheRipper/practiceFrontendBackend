const express = require("express");

const jokes = [
    {
        id: 1,
        title: 'A joke',
        content: 'This is a joke',
    },
    {
        id: 2,
        title: 'Another joke',
        content: 'This is another joke',
    },
    {
        id: 3,
        title: 'Third joke',
        content: 'This is Third joke',
    },
    {
        id: 4,
        title: 'fourth joke',
        content: 'This is fourth joke',
    },
    {
        id: 5,
        title: 'fifth joke',
        content: 'This is fifth joke',
    }
];

async function TheJokes(req, res) {
    try{
        res.send(jokes)
    }catch(err){
        console.log(err);
    }
    
}

module.exports = TheJokes;