
// profile.js - creates and displays my profile card

const firstName = "Magda";
const city = "Tbilisi";
const worksRemotely = true;

let age = 23;
let sessionsDone = 1;

// Update completed sessions
sessionsDone = sessionsDone + 1;

// Print profile card
console.log(`

    my profile card

Name: ${firstName}
Age: ${age}
City: ${city}
Works remotely: ${worksRemotely}
Sessions completed: ${sessionsDone}
`);

// Check variable types
console.log(typeof firstName);
console.log(typeof age);
console.log(typeof worksRemotely);
