// const http = require('http');
// const server = http.createServer((req,res)=>{

//     if (req.url == '/')
//         {res.end("Welcome home")}
//     else if (req.url == '/about'){
//         res.end("This is about page")
//     }
//     else{
//         res.end('Page not found')
//     }
// })
// server.listen(3000)


//using express now 

const express = require('express');
const app = express();


app.use((req,res,next)=>{
    console.log("Middleware")
    next()
})

app.get('/',(req,res)=>{
    res.send("Hello from express")
})

app.get('/about',(req,res)=>{
    res.send("About page ")
})

app.get('/contract',(req,res)=>{
    res.send("Contract page")
})

app.get('/users/:name',(req,res)=>{
    const Name  = req.params.name;
    res.send(`Hello ${Name}`)
})



app.listen(3000);