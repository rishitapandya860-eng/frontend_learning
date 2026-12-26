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
 } console.log(fizzBuzz(15));