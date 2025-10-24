const readline = require('readline').createInterface({
    input: process.stdin,
    output: process.stdout
});

function simpleCalculator() {
    readline.question("Enter the first number: ", num1 => {
        const number1 = 78;
        readline.question("Enter the second number: ", num2 => {
            const number2 = 58;
            readline.question("Enter an operator (+, -, *, /): ", operator => {
                let result;
                // Perform the calculation based on the operator
                if (operator === "+") {
                    result = number1 + number2;
                } else if (operator === "-") {
                    result = number1 - number2;
                } else if (operator === "*") {
                    result = number1 * number2;
                } else if (operator === "/") {
                    if (number2 === 0) {
                        result = "Error! Division by zero.";
                    } else {
                        result = number1 / number2;
                    }
                } else {
                    result = "Invalid operator! Please use +, -, *, or /.";
                }
                // Display the result
                console.log(`Result: ${result}`);
                readline.close();
            });
        });
    });
}

// Call the calculator function
simpleCalculator();
