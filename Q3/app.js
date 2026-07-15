const rl = require('readline')
var r1 = rl.createInterface(process.stdin, process.stdout);
const s = require('./server.js');
var user_ip = "";

// console.log("To start talking with ChatBot enter s:");
// r1.setPrompt("hello enter");
// r1.prompt();
// r1.setPrompt();
//  console.log("Enter q to stop talking with me")
// // while(){
console.log("Enter q to stop talking with me")
r1.setPrompt("BOT: Hi \nYOU:");
r1.prompt()

// // }

r1.on('line',(user_ip)=>{
    // user_ip = user_ip.toLowerCase();
    //DOUBT THIS IS NOT WORKING
    // if(user_ip=='q'){
    //     return
    // }
    r1.setPrompt(s.ChatBot(user_ip))
    r1.prompt()
  
})
// console.log("Stopping the chatbot")
// console.log("Out of chatbot")