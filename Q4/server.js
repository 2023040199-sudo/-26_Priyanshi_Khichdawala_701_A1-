//4. Write a program to create a compressed zip file for a folder.

const { exec } = require('child_process');

exec('zip -r Q4.zip .', (err) => {
    if (err) {
        console.log('Error:', err);
        return;
    }
    console.log('Folder compressed successfully!');
});