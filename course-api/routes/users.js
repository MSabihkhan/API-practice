const express = require('express');
const userrouter = express.Router();


userrouter.get('/:name',(req,res)=>{
    res.end(`Hello, ${req.params.name}`)
})

module.exports = userrouter