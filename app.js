//  mashiq-1
// const students = [
//   { name: "Quincy", percent: 96 },
//   { name: "Jason", percent: 84 },
//   { name: "Alexis", percent: 100 },
//   { name: "Sam", percent: 65 },
//   { name: "Katie", percent: 90 },
//   { name: "Anna", percent: 75 },
// ];

// function getNamesByGrade(students, grade) {
//   let newStudents = students.map((item) => {

//     if (item.percent >= 85 && item.percent <= 100) {
//       item.grade = 5
//     }
//     else if (item.percent >= 70 && item.percent < 85) {
//       item.grade = 4
//     }
//     else if (item.percent >= 60 && item.percent < 70) {
//       item.grade = 3
//     }
//     else {
//       item.grade = 2
//     }
//     return item
//   })

//   let arr = newStudents.filter((item) => item.grade == grade)
//   let name = []
//   arr.forEach(element => {
//     name.push(element.name)
//   })
//   console.log(name)
// }
// getNamesByGrade(students, 3);
// mashiq-3
// const arr = [1, 2, 3, 4, 5]
// const result = arr.map(num => num * num)
// console.log(result)
   // mashiq-4
// let number = [1, -4, 12, 0, -3, 29, -150]
// let sum = number.filter(item => item > 0).reduce((acc, item) => acc + item)
// console.log(sum)
   // mashiq-5
// let name = 'George Raymond Richard Martin'
// let split = name.split(" ").map(item => item[0]).join("")
// console.log(split)
// mashiq-6
// let a = {
//     color:"red";
//     price :"34000"
// };
// console.log(a.color, a.price);

// let user = [
// {name: 'John', age: 13}, 
// {name: 'Mark', age: 56}, 
// {name: 'Rachel', age: 45}, 
// {name: 'Nate', age: 67}, 
// {name: 'Jeniffer', age: 65} 
// ]
// let sortedUser = users.sort((a, b) => a.age - b.age)
// let differAge = sortedUser[sortedUser.Length-1].age - sortedUser[0].age
// console.log(differAge);
// mashiq-7
// let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
// let juft = arr.filter(num => num % 2 === 0)
// let toq = arr.filter(num => num % 2 !== 0)
// console.log(juft)
// console.log(toq)
// mashiq-8
// let number = [1, 2, 3, 1, 7, 9, 11, 6, 2, 4, 5, 7]
// let firstEelementValue = number.reduce((acc, item, index, arr) => {
//     let num = []
//     arr.forEach(element => {
//         if (!num.includes(element)){
//             num.push(element)
//         }
//     })
//     return num
// }, 0)
// console.log(firstEelementValue);
// mashiq-9
// const products = [
//   { id: 1, name: "Phone", price: 500, rating: 4.5 },
//   { id: 2, name: "Laptop", price: 1200, rating: 4.8 },
//   { id: 3, name: "Tablet", price: 300, rating: 4.2 },
//   { id: 4, name: "Headphones", price: 100, rating: 4.0 },
//   { id: 5, name: "Mouse", price: 50, rating: 3.9 }
// ];

// let byId = [...products].sort((a, b) => a.id - b.id);  id bo'yich
// console.log(byId); 

// mashiq-10
// const products = [
//   { id: 1, name: "Phone", price: 500, rating: 4.5 },
//   { id: 2, name: "Laptop", price: 1200, rating: 4.8 },
//   { id: 3, name: "Tablet", price: 300, rating: 4.2 },
//   { id: 4, name: "Headphones", price: 100, rating: 4.0 },
//   { id: 5, name: "Mouse", price: 50, rating: 3.9 }
// ];
// let sortedByRating = products.sort((a, b) => b.rating - a.rating);
// console.log(sortedByRating[1]);
// mashiq-11

// let sortedByPrice = products.sort((a, b) => a.price - b.price);
// console.log(sortedByPrice[0]);
// mashiq-12

// let sum = products.reduce((acc, item) => acc + item.price, 0);
// console.log(sum);
// mashiq-13

// let names = products.map(item => item.name);
// console.log(names);
// mashiq-14

// let found = products.find(item => item.id === 5);
// console.log(found.name);
// let products = [ 
//   { id: 6, name: "Smarthpone", price: 12000, rating: 4.5, discount: 20 }, 
//   { id: 2, name: "Acer", price: 10000, rating: 4.3, discount: 10 }, 
//   { id: 1, name: "Mac book", price: 17000, rating: 4.7, discount: 40 }, 
//   { id: 4, name: "HP", price: 21000, rating: 4.1, discount: 30 }, 
//   { id: 5, name: "Dell", price: 35000, rating: 4.9, discount: 30 }, 
// ];

// let result = products.filter(item => item.id !== 4);

// console.log(result);


