// Event loop
// const timeout = setTimeout(() => {
//   console.log("after 2 sec");  // появ.надпись через 2 сек
// }, 2000);
// clearTimeout(timeout);  // очистка надписі до появи

// setTimeout(() => {
//   console.log("after 3 sec");  // появ.надпись через 3 сек
// }, 3000);

// let count = 0;
// setInterval(() => {
//   console.log("tick", ++count); //кожну 1сек появл.tick1,tick2....
// }, 1000);

// function delay(callback, time = 1000) {
//   setTimeout(callback, time);
// }
// delay(() => {
//   console.log("timeout"); //появ.надпись через 8 сек
// }, 8000);

//ПРОМІСИ
// const delay = (time = 1000) => {
//   const promise = new Promise((resolve, reject) => {
//     setTimeout(() => {
//       resolve();
//     }, time);
//   });
//   return promise;
// };

// delay(2500).then(() => {
//   console.log("Timeout");
// });

//Синхронний код- виконання по порядку
//АСинхронний код-поки не пройде 5сек Hello! не виведе
// setTimeout(function greet() {
//   console.log("Hello!"); //друге виведе через 5 сек асинхронний код
// }, 5000);

// console.log("I'm being called before greet function."); //першочергово виведе асинхронний код

//СТек виклику(АСинхронний код)-як стопка книг-спочатку використовується верхня(зовнішня)
//Стек-структура даних,де елементи складено так,що останній елемент,який попаде в стек, виходит з нього першим
// function outer() {
//   function inner() {
//     // Функция 3
//     console.log("Hello!");
//   }
//   // Функция 2
//   inner();
// }
// // Функция 1
// outer();

// setTimeout(() => {
//   setTimeout(() => {
//     setTimeout(() => {
//       setTimeout(() => {
//         console.log("Hello!");  //через 20 сек появиться
//       }, 5000);
//     }, 5000);
//   }, 5000);
// }, 5000);

// CallBack (колбек) Функція,яка передається аргументом в другу функцію(викликаєм коли закінчимо)
// function hello(paramCallBack) {
//   console.log("Привіт, я занятий"); //Функция 1
//   paramCallBack(); //Цей аргумент викликається викликом hello(все що всередині)-"Домашкою"
//   console.log("Я вільний"); // Функция 3(викликаєм коли закінчимо)
// }
// hello(function () {
//   console.log("Домашкою"); // Функция 2
// });
// Привіт, я занятий
// Домашкою
// Я вільний

//PROMISE => FULFILLED(RESOLVE) | REJECTED
//PROMISE-об’єкт, що представляє результат асинхронної дії, яка може бути виконана успішно або з помилкою. За допомогою методів .then() і .catch() можна обробити результат або помилку
// Створюєтьсяся обєкт promise
// let promise = new Promise((resolve, reject) => {
//   setTimeout(() => {
//     // переведе промис в стан resolve(fulfilled) с результатом "result" через 1сек або reject хто раньше написаний
//     resolve("result");
//     reject(new Error("время вышло!"));
//     //після одного із визова resolve/reject промис уже не може «передумати».
//   }, 1000);
// });
// // promise.then- метод навязує обработчик на успішний результат або помилку
// promise.then(
//   (result) => {
//     // перша функція-обработчик - запуститься при визові resolve
//     alert("Fulfilled: " + result); // result - аргумент resolve
//   },
//   (error) => {
//     // друга функція - запуститься при визові reject
//     alert("Rejected: " + error); // error - аргумент reject
//   }
// );

const delay = (time = 1000) => {
  //Створюється функція delay, яка повертає Promise
  const promise = new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve([1, 2, 3]); //Через 5 секунд Promise виконується і повертає масив [1, 2, 3]
      // reject("Error in delay");
    }, time);
  });
  return promise;
};

//Викликається функція delay з аргументом 3000 (3 секунд)
// delay(3000)
//   .then((data) => {
//     console.log("Timing", data); //Перший метод then отримує цей масив, виводить його в консоль з текстом "Timing (3) [1, 2, 3]" і повертає новий масив
//     return data.map((x) => x ** 2); //і повертає новий масив з квадратами чисел [1, 4, 9]
//   })
//   .then((data) => {
//     console.log(data); //Другий метод then отримує масив [1, 4, 9] і виводить його в консоль
//   }) // декілька .then називається «Чейнинг» (chaining) Цепочки промисів
//   .catch((err) => {
//     //Метод .catch-перехоплює будь-які помилки (відхилення), які виникають у попередніх Promise у ланцюжку. Якщо будь-який Promise у ланцюжку був відхилений (rejected) за допомогою reject() або викинув помилку, виконання переходить до найближчого .catch.
//     console.log(err);
//   })
//   .finally(() => console.log("Final все відображає при resolve i reject"));

const getData = () => new Promise((resolve) => resolve([1, 2, 3, 4]));
// getData().then((array) => console.log(array)); //(4) [1, 2, 3, 4]
//АБО async await
//async - ключове слово, яке позначає функцію як асинхронну. Це означає, що функція завжди повертає Promise і може використовувати оператор await
// await - ключове слово, яке призупиняє виконання до завершення Promise
async function asyncExample() {
  try {
    await delay(3000);
    const data = await getData();
    console.log(data); //(4) [1, 2, 3, 4]
  } catch (e) {
    console.log(err);
  } finally {
    console.log("Final все відображає при resolve i reject");
  }
}
asyncExample();
