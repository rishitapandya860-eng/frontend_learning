//let i = 65;

//for(i=65; i<= 100; i++){
  //  console.log(i);
//}


//let num = 7;

//for(let i = 1; i<= 10; i++)
//console.log(num + "x" + i + "=" + num * i);



// for(let i = 1 ; i <=200; i++)
// {
//     if(i % 15 === 0){
//     console.log("fizz");}

//     else if(i % 3 === 0){
//         console.log("buzz");
//     }
//     else if(i % 5 === 0){
//         console.log("fizz buzz");
//     }
//     else{
//         console.log(i);
//     }
// }


// let rows = 5;

// for(let i = 1 ; i<= rows ; i ++){
//     let spaces = " ".repeat(rows - 1);
//     let stars = "*".repeat(2* i - 1);
//     console.log(spaces + stars);
// }



//  let rows  = 6;
// for (let i = 1 ; i <=rows; i ++){
//     let spaces= " ".repeat(rows - 1 );
//     let stars = "*".repeat(2 * i - 1);
//     console.log(spaces + stars);
// }  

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