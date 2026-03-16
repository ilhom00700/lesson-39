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
// mashiq-2
// const animals = ['dog', 'chicken', 'cat', 'dog', 'chicken', 'chicken', 'rabbit']
// const result = animals.reduce((obj, item) => {
//   if (obj[item]) {
//     obj[item]++
//   } else {
//     obj[item] = 1
//   }
//   return obj
// }, {})
// console.log(result)
