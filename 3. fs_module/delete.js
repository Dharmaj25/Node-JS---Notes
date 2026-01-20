const fs = require("fs");

try {
    fs.unlinkSync("./assets/temp.sh");
    console.log("File deleted successfully");
} catch (err) {
    console.log("File doesn't exists");
}