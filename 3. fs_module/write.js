const fs = require("fs");
fs.writeFileSync("./assets/writtenFile.docx", "This is some text written using nodeJS fs module");
console.log("File written successfully");