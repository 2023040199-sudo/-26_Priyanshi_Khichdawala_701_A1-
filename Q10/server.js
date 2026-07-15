//A program which uses global objects in nodejs. Also read command line arguments and print it.
console.log("Current File:", __filename);
console.log("Current Directory:", __dirname);

console.log("Command Line Arguments:");

process.argv.forEach((arg, index) => {
    console.log(`Argument ${index}: ${arg}`);
});

setTimeout(() => {
    console.log("Executed after 2 seconds");
}, 2000);