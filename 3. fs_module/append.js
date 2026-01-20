const fs = require("fs");
fs.appendFileSync("./assets/writtenFile.txt", "This is the text appended using append funciton of FS Module");
console.log("Data appended successfully");