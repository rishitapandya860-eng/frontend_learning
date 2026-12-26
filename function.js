// function getgrade(score)
// {
// if(score >= 90) return " A";
// else if(score >= 70) return "B";
// else if(score >= 50) return " c";

// else
//     return "F";
// }

// console.log(getgrade(85));
// console.log(getgrade(70));


// function example(age)
// {
// if (age <= 7) { 
//   return  "Infant";
// } else if (age <= 12) {
//   return "Child";
// } else if (age <= 19) {
//   return "Teenager";
// } else if (age <= 59) {
//   return "Adult";
// }
// else {
//   return  "Senior";
// }
// }
// console.log(example(13));
// console.log(example(60));



// function multiplicationTable(n) {
//   let result = "";
//   for (let i = 1; i <= 10; i++) {
//     result += n + " x " + i + " = " + n * i + "\n";
//   }
//   return result;
// }

// console.log(multiplicationTable(17));


 function fizzBuzz(limit) {
   let result = [];
   for (let i = 1; i <= limit; i++) {
     if (i % 15 === 0) {
       result.push("fizz buzz");
     } else if (i % 3 === 0) {
       result.push("fizz");
     } else if (i % 5 === 0) {
       result.push("buzz");
     } else {
      result.push(i);
  }
   }
   return result;
 }

 console.log(fizzBuzz(15));

function starPyramid(rows) {
  let result = "";
  for (let i = 1; i <= rows; i++) {
    result += " ".repeat(rows - i) + "*".repeat(2 * i - 1) + "\n";
  }
  return result;
}

console.log(starPyramid(5));