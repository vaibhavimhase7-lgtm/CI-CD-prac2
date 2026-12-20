const { add, greet } = require("../src/app");

console.log("Testing add function:");

if (add(2, 3) === 5) {
    console.log("Add Test Passed");
} else {
    console.log("Add Test Failed");
}

console.log("Testing greet function:");

if (greet("Vaibhavi") === "Hello, Vaibhavi") {
    console.log("Greet Test Passed");
} else {
    console.log("Greet Test Failed");
}