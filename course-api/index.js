const http = require('http');
const server = http.createServer((req,res)=>{

    if (req.url == '/')
        {res.end("Welcome home")}
    else if (req.url == '/about'){
        res.end("This is about page")
    }
    else{
        res.end('Page not found')
    }
})
server.listen(3000)