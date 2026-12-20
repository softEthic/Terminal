const output = document.getElementById("output");
const commandHistory = [];
console.log("ETHIC TERMINAL INITIALIZED");
// console log

// document.getElementbyId
const commandInput = document.getElementById("command-input");
console.log(commandInput);
// first } close if statement second } close the function ); close the event listener
commandInput.addEventListener("keydown", function(event) {
// false = prompt 
if(event.key === "Enter") { 
const command = commandInput.value.trim().toLowerCase();
commandHistory.push(command);
// print the command
console.log(command);
if(command === "help") {
output.textContent = "Available commands: help, about, whoami,history";
// false 
} else if (command === "about") {
    output.textContent = "ETHIC TERMINAL V1.0 - Personal terminal simulator";
} else if (command === "whoami") {
      output.textContent = "User: Ethic"; 
} else if (command === "clear") {
    output.textContent = "";
} else if (command === "history") {
    output.textContent = commandHistory.join("help|about|whoami|history")
} else {
     output.textContent ="Unknown command. Type help for available commands.";
}
}
});