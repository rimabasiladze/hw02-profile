// a little about me

const name = "Rima";
const city = "Tbilisi";

let time = "20:00";
let sessionsDone = 1;

// Increase completed sessions by 1
sessionsDone = sessionsDone + 1;

let isBeginner = true;

// Print profile
console.log(`
hi i'm
Name: ${name}
City: ${city}
Time: ${time}
Completed sessions: ${sessionsDone}
Beginner: ${isBeginner}
`);

// Check
console.log(typeof name);
console.log(typeof sessionsDone);
console.log(typeof isBeginner);