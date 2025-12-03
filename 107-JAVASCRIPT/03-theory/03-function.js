//Function Declaration
// function greet(name) {
//   //можна спочатку об*явити
//   console.log("hello-", name);
//   return undefined; //У ВСІХ Ф-ЯХ СТОЇТЬ "return undefined "-ЙОГО НЕ ПИШУТЬ
// }

// //Function Expression
// const greet2 = function (name) {
//   // не можна спочатку об*явити
//   console.log("2 hello-", name);
// };

// greet("Myroslav");
// greet2("Myroslav");
// console.dir(greet);

// setTimeout(greet, 1500); //hello- undefined
// setTimeout(function () {
//   console.log("Timeout 2000"); //появиться через 2сек Timeout 2000
// }, 2000); //
// setTimeout(function () {
//   greet("Myroslav2"); //появиться через 3сек hello- Myroslav2
// }, 3000);

// setInterval(function () {
//   // console.log(1);
//   console.log(Math.random());
// }, 2000);  // кожні 2 сек число повторяє

// let counter = 0;
// const interval = setInterval(() => {
//   if (counter === 5) {
//     clearInterval(1000);
//   } else {
//     console.log(++counter);
//   }
// }, 2000);

// let counter = 0;
// const interval = setInterval(function () {
//   console.log(++counter);
// }, 2000);

//Arrow Functions
// function arrow(name) {
//   console.log("hello-", name);
// }
//АБО
// const arrow = (name) => {
//   console.log("hello-", name);
// };
//АБО
// const arrow = (name) => console.log("hello-", name);
// arrow("Myr");

// function pow(num, exp) {
//   return Math.pow(num, exp);
// }
// //АБО
// const pow2 = (num, exp) => {
//   return Math.pow(num, exp);
// };
// //АБО
// const pow3 = (num, exp) => Math.pow(num, exp);

// console.log(pow(2, 3)); //pow-піднес.до степеня 2 в кубі
// console.log(pow2(3, 3)); //pow-піднес.до степеня 3 в кубі
// console.log(pow3(4, 3)); //pow-піднес.до степеня 3 в кубі

//Default Parameters

// const sum = (a = 40, b = 3) => a + b;
// console.log(sum(40, 2)); //42
// console.log(sum()); //43

// function sumAll(...num) {
//   console.log(num); //[1, 2, 3, 4, 5]
// }

// function sumAll(...num) {
//   let res = 0;
//   for (let n of num) res += n;
//   return res;
// }
//АБО
// return num.reduce((acc.cur) =>(acc += cur), 0)
// }
// console.log(sumAll(1, 2, 3, 4, 5)); // 15 сумма

//Closures (Замикання функція в функції)

// function createPerson(name) {
//   return function (lastname) {
//     console.log(name + " " + lastname);
//   };
// }
// const addLastName = createPerson("Myroslav");
// addLastName("Vorobec"); //Myroslav Vorobec
// addLastName("Petrov"); //Myroslav Petrov
//Створюється функція createPerson, яка приймає параметр name
// Викликається функція createPerson("Myroslav"), де "Myroslav" стає значенням параметра name
// Функція createPerson повертає нову функцію, яка "запам'ятовує" значення name через замикання
// Ця нова функція зберігається в константі addLastName
// Викликається функція addLastName("Vorobec"), де "Vorobec" стає значенням параметра lastname
// Внутрішня функція виводить в консоль "Myroslav Vorobec" (об'єднання збереженого name та переданого lastname)
