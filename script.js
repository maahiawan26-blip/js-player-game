// =================================question -1=================================

// Guess the Number Game – JavaScript Code

// Step 1: Random number (1–10)
// let secretNumber = Math.floor(Math.random() * 10) + 1;

// // Step 2: Attempts
// let attempts = 3;
// let userGuess;

// // Step 3: Loop (3 attempts)
// for (let i = 1; i <= attempts; i++) {

//     // User se input lena
//     userGuess = prompt("Attempt " + i + ": Guess a number (1-10)");

//     userGuess = Number(userGuess);

//     // Step 4: Check win
//     if (userGuess === secretNumber) {
//         console.log("🎉 You Win!");
//         break;
//     }

//     // Step 5 & 6: Too Low / Too High
//     else if (userGuess < secretNumber) {
//         console.log("📉 Too Low");
//     } 
//     else {
//         console.log("📈 Too High");
//     }

//     // Step 7: Last attempt lose
//     if (i === attempts) {
//         console.log("❌ You Lost!");
//     }
// }

// // Step 8: Final info
// console.log("Secret Number was: " + secretNumber);
// console.log("Total Attempts: " + attempts);

// ===============================question -2===========================================

// Dice Game (Player vs Player) – JavaScript Code

// Step 1: User se rounds ka number lena
// let rounds = prompt("Enter number of rounds:");

// // Step 2: Scores ke variables
// let player1Score = 0;
// let player2Score = 0;

// // Step 3: Loop chalana
// for (let i = 1; i <= rounds; i++) {

//     console.log("Round " + i);

//     // Step 4: Random dice numbers (1–6)
//     let player1Dice = Math.floor(Math.random() * 6) + 1;
//     let player2Dice = Math.floor(Math.random() * 6) + 1;

//     console.log("Player 1 rolled: " + player1Dice);
//     console.log("Player 2 rolled: " + player2Dice);

//     // Step 5: Compare
//     if (player1Dice > player2Dice) {
//         console.log("Player 1 wins this round");
//         player1Score++;
//     } 
//     else if (player2Dice > player1Dice) {
//         console.log("Player 2 wins this round");
//         player2Score++;
//     } 
//     else {
//         console.log("Draw");
//     }

//     console.log("----------------------");
// }

// // Step 6: Final scores print
// console.log("Final Score:");
// console.log("Player 1: " + player1Score);
// console.log("Player 2: " + player2Score);

// // Step 7: Winner check
// if (player1Score > player2Score) {
//     console.log("🏆 Player 1 wins the game!");
// } 
// else if (player2Score > player1Score) {
//     console.log("🏆 Player 2 wins the game!");
// } 
// else {
//     console.log("🤝 Match Draw!");
// }


// ==========================question - 3===================================
// Rock Paper Scissors – JavaScript- code

// Step 1: User se input lena
// let userChoice = prompt("Enter rock, paper, or scissors:");

// // Step 2: Lowercase me convert
// userChoice = userChoice.toLowerCase();

// // Step 3: Valid input check
// let options = ['rock', 'paper', 'scissors'];

// if (!options.includes(userChoice)) {
//     console.log("❌ Invalid input");
// } else {

//     // Step 4: Array already bana liya (options)

//     // Step 5: Computer ka random choice
//     let randomIndex = Math.floor(Math.random() * 3);
//     let computerChoice = options[randomIndex];

//     // Step 6: Compare
//     let result;

//     if (userChoice === computerChoice) {
//         result = "🤝 Draw";
//     } 
//     else if (
//         (userChoice === "rock" && computerChoice === "scissors") ||
//         (userChoice === "paper" && computerChoice === "rock") ||
//         (userChoice === "scissors" && computerChoice === "paper")
//     ) {
//         result = "🎉 User won";
//     } 
//     else {
//         result = "💻 Computer won";
//     }

//     // Step 7: Print result
//     console.log("User choice: " + userChoice);
//     console.log("Computer choice: " + computerChoice);
//     console.log("Result: " + result);
// }
// =============================question 4===========

// Digit Password Generator


// let password = "";


// for (let i = 0; i < 5; i++) {

    
//     let randomNum = Math.floor(Math.random() * 10);

   
//     password += randomNum;
// }


// console.log("Generated Password: " + password);







// date and time=====

var rightNow = new Date()
console.log(typeof rightNow);

var rightNow = rightNow .toString()
console.log(typeof rightNowStr);
console.log(rihtNowStr);
console.log(rightNowStr .slice(0,4));
console,log()