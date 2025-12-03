const names = ["Мирослав", "Олена", "Вова", "Оля"];

/*names.push("Аліна"); //додати в кінець масива
names.unshift("Катя"); //додати в початок масива
names.shift(); //видал перший елем масива
names.pop(); //видал останнійй елем масива*/

// console.log(names.reverse()); //елементи перевертає обратно
// console.log(names.toReversed());  //елементи перевертає обратно не трогає оригінал
// console.log(names.sort()); //сортує по алфав
// console.log(names.splice(2, 1)); //видаляє з 2-им індексом, 1-н елемент

// const woman = "Оля";
// // const woman = "Оля!"; //-1
// const index = names.indexOf(woman);
// console.log(index); //3
// names[index] = "Оля Велика"; //змінили Оля на Оля Велика
// console.log(names[index]); //Оля

// const capitalName = names.map(function (name, index) {
//   //   const newName = name + "!";
//   //   return newName;  //['Мирослав!', 'Олена!', 'Вова!', 'Оля!']-додає '!'
//   //   return name.toUpperCase(); //['МИРОСЛАВ', 'ОЛЕНА', 'ВОВА', 'ОЛЯ']
//   if (index === 1) {
//     return "Оля Велика"; //вставить  в 1-ий індекс "Оля Велика"
//   }
//   return name;
// });
// console.log(capitalName);

// console.log(names.includes("Вова")); //true
// console.log(names.includes("Вов")); //false
console.log(names);

const people = [
  { name: "Мирослав", budget: 4200 },
  { name: "Олена", budget: 15100 },
  { name: "Вова", budget: 300 },
  { name: "Оля", budget: 7520 },
];

// const findPerson = people.find(function (person) {
//   return person.budget === 7520;
// });
// console.log(findPerson); //name: 'Оля', budget: 7520}

// let sumBuget = 0;
// const filter = people.filter(function (p) {
//   // функція,яку filter викликає для кожного елемента масиву people,
//   //p → параметр функції, тобто один елемент масиву
//   //p.budget → звертаємось до властивості budget в об’єкті p.
//   return p.budget > 5000; //фільтрує у кого бюджет>5000
// });
// console.log(filter); //виведе у кого бюджет>5000
// filter.forEach(function (p) {
//   sumBuget = sumBuget + p.budget; //
// });
// console.log(sumBuget); // 15100+7520=22620

// const sumBuget = people

// function sum(a, b) {
//   console.log(a + b + "!-!"); //5!-!
// }
// sum(2, 3);
// //або
// function sum(a, b) {
//   return a + b; //зупиняє виконання функції і повертає значення?все після нього не виконується
//   console.log("Hello"); // після return нічого не працює
// }
// console.log("privet"); // За межами функції працює
// const result = sum(2, 3);
// console.log(result); // 5

// function showArgs() {
//   console.log(arguments);
// }
// showArgs(1, 2, 3); // [1, 2, 3] (псевдомасив)

// КОРОТКО:
// const find = people.find(function (person) {
// return person.budget > 5000;
// або
// const find = people.find((p)=>p.budget > 5000)

// const nam = ["іван", "оля", "петро"];
// const capitalName = nam.map(function (name, index) {
//   return name.toUpperCase();
// }); //map→"перетворювач" масиву:бере всі елементи-застосовує до них правило-повертає новий масив.Оригінальний масив nam не змінюється → створюється новий.
// console.log(capitalName); //['ІВАН', 'ОЛЯ', 'ПЕТРО']

// const numbers = [1, 2, 3, 4];
// const sum = numbers.reduce(function (acc, num) {
//   return acc + num; //reduce() ― метод, який послідовно перебирає елементи масиву і накопичує результат у одній змінній.
// }, 10);  //10+1+2+3+4=20
// console.log(sum); // 20

// const numbers = [5, 12, 8, 130, 14];
// const max = numbers.reduce((acc, num) => {
//   return num > acc ? num : acc;
// }, numbers[0]);
// console.log(max); // 130-макс

// const people = [
//   { name: "Іван", budget: 3000 },
//   { name: "Оля", budget: 7000 },
//   { name: "Петро", budget: 5000 }
// ];
// const totalBudget = people.reduce((acc, person) => acc + person.budget, 0);
// console.log(totalBudget); // 15000

const string = "привіт,як справи?";
// const reversed = string.split().join(); //split-із строки в масив,join-із масива в строку
const reversed = string.split("").join("!"); //п!р!и!в!і!т!,!я!к! !с!п!р!а!в!и!?
console.log(reversed); //['привіт,як справи?']
