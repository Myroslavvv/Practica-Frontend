// console.log(new Date());  //04-date.js:1 Wed Oct 01 2025 21:50:13 GMT+0300 (Восточная Европа, летнее время)
// const now = new Date();
// const start = new Date(0);
// const start1 = new Date(1000 * 60 * 60 * 24 * 365); //Fri Jan 01 1971 03:00:00
// const start2 = new Date(2011, 0, 4, 12, 42, 12); //Tue Jan 04 2011 12:42:12
// console.log(now);
// console.log(start); //Thu Jan 01 1970 03:00:00
// console.log(start1);
// console.log(start2);

// console.log(now.getFullYear());
// console.log(now.getMonth());
// console.log(now.getDate());
// console.log(now.getHours());
// console.log(now.getMinutes());

// now.setFullYear(2055);
// now.setMonth(3);
// now.setDate(3);
// now.setHours(3);
// now.setMinutes(3);
// console.log(now);//Sat Apr 03 2055 03:03:01

// console.log(now.toDateString()); //Wed Oct 01 2025
// console.log(now.toTimeString()); //22:13:19 GMT+0300 (Восточная Европа, летнее время)
// console.log(now.toLocaleDateString()); //01.10.2025
// console.log(now.toLocaleTimeString()); //22:33:59

//============

// const now = new Date();
// let mode = "time";
// let mode = "date";

let mode = "full";
const output = document.getElementById("output");
const fullBtn = document.getElementById("full");
const dateBtn = document.getElementById("date");
const timeBtn = document.getElementById("time");

// fullBtn.onclick = function () {
// 	mode = "full";
//   update();
// };
// dateBtn.onclick = function () {
// 	mode = "date";
//   update();
// };
// timeBtn.onclick = function () {
// 	mode = "time";
//   update();
// };
//АБО ФУНКЦІЯ ЗАМИКАННЯ-функція всередині іншої функції звертається до змінних із зовнішньої функції
function bindMode(name) {
  return function () {
    mode = name;
    update();
  };
}
fullBtn.onclick = bindMode("full");
dateBtn.onclick = bindMode("date");
timeBtn.onclick = bindMode("time");

// setInterval(update, 1000);
setInterval(update, 100);
update();

function update(formatMode) {
  output.textContent = format(mode);
}

function format(formatMode) {
  const now = new Date();

  switch (formatMode) {
    case "time":
      return now.toLocaleTimeString() + " " + now.getMilliseconds();
    case "date":
      return now.toLocaleDateString();
    case "full":
      return now.toLocaleDateString() + " " + now.toLocaleTimeString();
    default:
      return now.toLocaleTimeString();
  }
}

//ЗАМИКАННЯ
function outerFunction() {
  var outerVariable = "Привіт, я змінна із зовнішньої функції!";
  function innerFunction() {
    console.log(outerVariable);
  }
  return innerFunction;
}
var myFunction = outerFunction();
myFunction(); // Виводить "Привіт, я змінна із зовнішньої функції!"
//У цьому прикладі innerFunction є замиканням, тому що вона може отримати доступ до змінної outerVariable, яка визначена у зовнішній функції outerFunction.
