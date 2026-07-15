//A program which calls useful functions in fs module.

const fs = require('fs');

fs.writeFile('sample.txt', 'Hello Node.js!', (err) => {
    if (err) throw err;

    fs.readFile('sample.txt', 'utf8', (err, data) => {
        if (err) throw err;
        console.log(data);

        fs.appendFile('sample.txt', '\nWelcome to FS Module.', (err) => {
            if (err) throw err;

            fs.rename('sample.txt', 'newSample.txt', (err) => {
                if (err) throw err;

                fs.stat('newSample.txt', (err, stats) => {
                    if (err) throw err;
                    console.log(stats.size);

                    fs.unlink('newSample.txt', (err) => {
                        if (err) throw err;
                        console.log('File deleted');
                    });
                });
            });
        });
    });
});
