const express = require('express');
const userrouter = express.Router();


userrouter.get('/:name',(req,res)=>{
    res.end(`Hello, ${req.params.name}`)
})

userrouter.post('/',(req,res)=>{
    res.end(`Created user:, ${req.body.name}`)
})

module.exports = userrouter