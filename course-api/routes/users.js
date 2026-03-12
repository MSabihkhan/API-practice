const express = require('express');
const userrouter = express.Router();
const User = require('../models/User')

userrouter.get('/:name',(req,res)=>{
    res.end(`Hello, ${req.params.name}`)
})

userrouter.post('/',async (req,res)=>{
    console.log("in function")
    const Name = req.body.name;
    const Email = req.body.email;
    const newuser = new User({name:Name,
                            email: Email})
    await newuser.save();
    console.log("saved")
    res.send("Createdused")
})

userrouter.get('/',async (req,res)=>{
    allusers = await User.find()
    res.json(allusers)
})

userrouter.put('/:id',async(req,res)=>{
    const id = req.params.id
    const data = req.body
    const new_data = await User.findByIdAndUpdate(id,data,{new:true})
    res.send(new_data)
})

userrouter.delete('/:id' , async(req,res)=>{
    const id = req.params.id;
    await User.findByIdAndDelete(id)
    res.end("Deleted")
})

module.exports = userrouter