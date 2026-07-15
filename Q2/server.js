// Develop a web server which serves static resources.
const static = require('node-static');
const fileServer = new static.Server('./static');
const http=require('http');
var server =  http.createServer(function(req,res){
    req.addListener('end',function(){
        fileServer.serve(req,res);
    }).resume();
}).listen(8000);
console.log("Listening to PORT - 8000")