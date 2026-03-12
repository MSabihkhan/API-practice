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

app.use(express.json());


app.get('/',(req,res)=>{
    res.send("Hello from express")
})

app.get('/about',(req,res)=>{
    res.send("About page ")
})

app.get('/contract',(req,res)=>{
    res.send("Contract page")
})
const userroutes = require('./routes/users')
app.use('/users',userroutes)



app.listen(3000);