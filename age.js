let age = Number(process.argv[2]);
let group;

if (age <= 7) {
  group = "Infant";
} else if (age <= 12) {
  group = "Child";
} else if (age <= 19) {
  group = "Teenager";
} else if (age <= 59) {
  group = "Adult";
} else {
  group = "Senior";
}
console.log("Age group: " + group);