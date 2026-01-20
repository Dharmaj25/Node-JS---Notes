const path = require("path");
const fs = require("fs");

//Func 1: Path.join() ---> Takes names in array, creates a path out of it, platform based, decides forward/backward slash on its own.
const filePath = path.join("assets","files","file.txt");
const fileData = fs.readFileSync(filePath, {encoding : "utf-8"});

console.log(filePath);
console.log(fileData);


//Func2 2: Path.resolve() ---> Takes paths, and resolve it to absolute path(Means statring from the root directory of the project till the path written)
//It takes complete path from root till current directory where this file is running, and then adds the paths written in the function 
const filePath2 = path.resolve("assets", "files", "file.txt");
console.log(filePath2);


//Func 3: Path.basename ---> Takes a path, and returns the last file name or folder name from it, i.e. the last string with which path is ending.
//E.g. src/assets/file.txt or src/assets/images/img.png
const filePath3 = "src/path module/assets/file.txt";
console.log(path.basename(filePath3));


//Func 4: path.extname ---> Takes a path, and returns the file extension from it.If no file at the end of the path, then returns blank string.
//E.g. Takes src/app/assets/file.txt ---> Returns .txt
const filePath4 = "src/path module/assets/file.png";
console.log(path.extname(filePath4));


//Func 4: path.parse ---> Takes path, returns an object where details are mdentioned like root directory, base, extension etc,
const filePath5 = "/src/path module/assets/file.txt";
console.log(path.parse(filePath5));