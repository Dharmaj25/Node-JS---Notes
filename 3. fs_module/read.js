const fs = require("fs");

console.log("Reading File Syncronously...");

//Reading file without encoding , prints buffer:
const fileData = fs.readFileSync("./assets/data.txt");

console.log("File Read Syncronously...")
console.log(fileData);

console.log("-----------X-------------X-------------");

console.log("Reading File Asyncronously...")
fs.readFile("./assets/data.txt", (err, data) => {
    console.log(data.toString());
}, );
console.log("File read asyncronously...");