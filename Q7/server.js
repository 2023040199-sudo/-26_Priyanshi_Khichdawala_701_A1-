// Develop a node web server with a route /google which can fetch data of google page using
//  fetch() using async-await model and show as a response.

const http = require('http')

var server = http.createServer(
    async(req,res)=>{
        if(req.url=='/google'){
            try{
                const response = await fetch("https://www.google.com/")
                const data = await response.text()

                res.writeHead(200,{'Content-type':'text/html'})
                res.end(data)
            }
            catch(err){
                res.writeHead(500,{'Content-type':'text/plain'})
                res.end("Error fetching google page...")
            }
        } 
        else{
            res.writeHead(404,{'Content-type':'text/plain'})
            res.end("Page not found")

        }
    }
);

server.listen(8000, () => {
    console.log('Server running at http://localhost:8000');
});