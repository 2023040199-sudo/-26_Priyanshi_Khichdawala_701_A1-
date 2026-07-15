const fs = require('fs');
const zlib = require('zlib');



// Compress it into .gz
const input = fs.createReadStream('hi.txt.gz');
const output = fs.createWriteStream('hi.txt');

input
  .pipe(zlib.createGunzip())
  .pipe(output)
  .on('finish', () => {
    console.log('hi.txt unzipped successfully');
  });