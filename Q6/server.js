//Write a program to promisify fs.unlink function and call it.

const fs = require('fs')
const util = require('util')

const promiseToUnlink = util.promisify(fs.unlink)

promiseToUnlink('file.txt').then(
    ()=>{
        console.log("File deleted successfully!!!!!")
    })
    .catch(
        (err)=>{
            console.log("ERROR: An error occurred while deleting your file")
        }
    );

