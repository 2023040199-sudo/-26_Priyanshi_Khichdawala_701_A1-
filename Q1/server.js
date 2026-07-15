/*1. Develop nodejs application with following requirements:
- Develop a route "/gethello" with GET method. It displays "Hello NodeJS!!" as response.
- Make an HTML page and display.
- Call "/gethello" route from HTML page using AJAX call. (Any frontend AJAX call API can be
used.)*/

const http = require('http');

//create server
const server = http.createServer(
    (req,res)=>{
        res.setHeader("Access-Control-Allow-Origin","http://127.0.0.1:5500");
        if(req.url=="/gethello"){
            res.writeHead(200,{"content-type":"text/html"});
            res.write("Hello NodeJS!!");
            res.end("<br>This is the end...");
        }
        else{  
            res.write("Error: Requested route not found");
            res.end("<br>This is the end...");  
        }
    }
);
server.listen(8000,(err)=>{
    console.log("Listening on PORT: 8000");
})