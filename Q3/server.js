//Develop a module for domain specific chatbot and use it in a 
// command line application.


var my_data = {
    "name": "Maia",
    "age" : 22
};
module.exports.ChatBot = function(user_ip){
        user_ip = user_ip.toLowerCase();
        // console.log(user_ip);
        if(user_ip.indexOf("hi")>-1 || user_ip.indexOf("hello")>-1 || user_ip.indexOf("namaste")>-1){
            //console.log("in Hello case")
            return ("BOT: Hello! How may I help you? \nYOU:");
            
        }
        else if(user_ip.indexOf("your name")>-1 || user_ip.indexOf("age")>-1 || user_ip.indexOf("about you")>-1){
            //console.log("in name || age || about case")
            return ("BOT: Hello! I am "+my_data['name']+" and my age is "+my_data['age']+"\nYOU:");
            
        }
        else if(user_ip.indexOf("ai")>-1 || user_ip.indexOf("full form")>-1){
            //console.log("in ai case")
            return ("BOT: AI means Artificial Intelligence.\nYOU:");
            
        }
        else if(user_ip.indexOf("node.js")>-1 || user_ip.indexOf("node")>-1 ||  user_ip.indexOf("use of node")>-1){
            //console.log("in node case")
           return ("BOT: Node.js is an opensource language used to create server of our own!!\nYOU:");
            
        }
        else if(user_ip.indexOf("npm")>-1 ||  user_ip.indexOf("use")>-1){
            //console.log("in npm case")
            return ("BOT: NPM is node package manager!!\nYOU:");
      
        }
        else{
            //console.log("in npm case")
            return ("BOT: Sorry, I right now don't have reference to what you have asked right now.\nYOU:");
    
        }

    
}