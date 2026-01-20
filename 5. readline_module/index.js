const readline = require("readline");

const interface = readline.createInterface({
    input: process.stdin,
    output : process.stdout
});

interface.question("Enter num 1: ", (num1) => {
    interface.question("Enter num 2: ", (num2) => {
        console.log(parseInt(num1) + parseInt(num2));
    })
})