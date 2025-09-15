// Chapter 17 to 20
// ARRAYS AND LOOP

// 1.
// var multiArray = [];

// 2.
// var matrix = [
//     [0,1, 2, 3],
//     [1, 0, 1, 2],
//     [2, 1, 0, 1]
// ];
// console.log(matrix);

// 3.
// for (var i = 1; i <= 10; i++) {
//     console.log(i);
// }

// 4.
// var tableNumber = +prompt("Enter a number to show it's multiplication table");
// var tableRange = +prompt("Enter length multiplication table");
// for (var i = 1; i <= tableRange; i++) {
//     document.write(tableNumber, "x", i, "=", tableNumber * i, "<br>");
// }

// 5.
// var fruits = ["apple","<br>", "banana","<br>", "mango","<br>", "orange","<br>", "strawberry"];

// for (let i = 0; i < fruits.length; i++) {
//     document.write(fruits[i]);
// }
// document.write("Element at index 0 is apple <br> Element at index 1 is banana <br> Element at index 2 is mango <br> Element at index 3 is orange <br> Element at index 4 is strawberry <br>");


// 6.
// a.
// var counting = [];
// for (var i = 1; i <= 15; i++) {
//     console.log(i);
// }

// b.
// var counting = [];
//  for (var i = 10; i >= 1; i--) {
//          console.log(i);

//  }

// c.
// var even = [];
// for (var i = 0; i <= 20; i +=2) {
//     console.log(i);
// }

// d.
// var odd = [];
// for (var i = 1; i <= 20; i +=2) {
//     console.log(i);
// }

// e.
// var series = [];
// for (var i = 2; i <= 20; i +=2) {
//     console.log(i + "k");
// }

// 7.

// var A = ["cake", "apple pie", "cookie", "chips", "patties"];
// var userInput = prompt("Welcome to ABC Bakery. What do you want to order?").toLowerCase();
// var found = false;
// for (var i = 0; i < A.length; i++) {
//     if (A[i].toLowerCase() === userInput) {
//         alert(userInput + " is available at index " + i + " in our bakery.");
//         found = true;
//         break;
//     }
// }

// if (!found) {
//     alert("We are sorry. " + userInput + " is not available in our bakery.");
// }



// 8.
// var A = [24, 53, 78, 91, 12];

// var largest = A[0];

// for (let i = 1; i < A.length; i++) {
//     if (A[i] > largest) {
//         largest = A[i];
//     }
// }

// console.log("Array items: " + A.join(", "));
// console.log("The largest number is: " + largest);


// 9.
// var A = [24, 53, 78, 91, 12];
// var smallest = A[0];
// for (var i = 1; i < A.length; i++) {
//     if (A[i] < smallest) {
//         smallest = A[i];
//     }
// }
// console.log("Array items: " + A.join(", "));
// console.log("The smallest number is: " + smallest);

// 10.
// for (var i = 1; i <= 100; i++) {
//     if (i % 5 === 0) {
//         document.write(i,",");
//     }
// }
