let num = 42;
let firstName = "Myroslav";
const isProgrammer = true;

/*Can do(дозволено)
let $ = 'test'
let $num = 'test'
let num$ = 'test'
let _ = 49
let _num = 49
let num_ = 49
let first_name = 'Elena'    //bad
let myNum = 34  //good
let num42 = 10*/

/*Restricted(заборонено)
let 42num = '11'
let my-num = 1
let const*/

firstName = "Max";
// isProgrammer = false;

// alert(firstName);
// console.log(firstName);  //Max
// console.log("Text:", firstName); //Text: Max
// console.log("Text:", num, isProgrammer); //Text: 42 true

// console.log(num + 10); //52
// console.log(num - 10); //32
// console.log(num * 10); //420
// console.log(num / 10); //4.2

// let num2 = num + 10;
// console.log(num, num2); //42 52
// num = num2 - num;
// console.log(num, num2); //10 52

// let num3 = num + (10 * 2) / 5 - 1; //45
// console.log(num3);

// const fullName = firstName + " Vorobec";
// const fullName = firstName + " " + "Vorobec";
// console.log(fullName);

const resultElement = document.getElementById("result");
/*document-обєкт представляє всю html-сторінку,getElementById('result')-метод який шукає в html елем.з атрибутом id=result*/
// console.log(resultElement);
// console.log(resultElement.textContent);
// resultElement.textContent = 42;

const input1 = document.getElementById("input1");
const input2 = document.getElementById("input2");
const submitBtn = document.getElementById("submit");
const plusBtn = document.getElementById("plus");
const minusBtn = document.getElementById("minus");
let action = "+";

// console.log(input1.value); //10
// const sum = input1.value + input2.value;
// const sum = Number(input1.value) + Number(input2.value);
// resultElement.textContent = sum; // 10 5  or 15
// console.log(typeof sum); //string or number

plusBtn.onclick = function () {
  action = "+";
};
minusBtn.onclick = function () {
  action = "-";
};

function printResult(result) {
  console.log(result);
  if (result < 0) {
    resultElement.style.color = "red";
  } else {
    resultElement.style.color = "blue";
  }
  resultElement.textContent = result;
}

function computerNumberWithAction(inp1, inp2, actionSymbol) {
  const num1 = inp1.value;
  const num2 = inp2.value;
  //   if (actionSymbol == "+") {
  //     return num1 + num2;
  //   } else {
  //     return num1 - num2;
  //   }
  //або тернарний оператор

  debugger;

  const result = actionSymbol == "+" ? num1 + num2 : num1 - num2;
  return result;
}

submitBtn.onclick = function () {
  const result = computerNumberWithAction(input1, input2, action);
  printResult(result);

  //   console.log("Hello");
  //   if (action == "+") {
  // const sum = Number(input1.value) + Number(input2.value);
  // resultElement.textContent = sum; //виведе результ при натисканні "підрах" в id="result"
  // if (sum < 0) {
  //   resultElement.style.color = "red";
  // } else {
  //   resultElement.style.color = "blue";
  // }
  // resultElement.textContent = sum;
  // printResult(sum);
  //   }
  //   if (action == "-") {
  //   else if (action == "-") {
  // const sum = Number(input1.value) - Number(input2.value);
  // resultElement.textContent = sum; //виведе результ при натисканні "підрах" в id="result"
  // if (sum < 0) {
  //     resultElement.style.color = "red";
  // } else {
  //     resultElement.style.color = "blue";
  // }
  // resultElement.textContent = sum;
  // printResult(sum);
  //   }
};

/*function info(word) {
  console.log(word + "!!!"); //function виносить повторяющий код в окреме місце,куди ми зсилаємося,щоб не прописувати код ще раз
}
function summa(a, b) {
  let res = a + b;
  console.log(res);
  info(res); // 12!!! в функцію info вставив функцію res
}
info("SlOVO"); //звідси слово передається у () функції
info("SlAVA");
summa(5, 7); // 12 із функції summa*/

/*function sum(arr) {
  let gap = 0;
  for (let i = 0; i < arr.length; i++) {
    gap += arr[i];
  }
  return gap; // робить повернення змінної,яку можна потім використати(помнож на 2)
}
let array = [6, 8, 1];
let array_2 = [6, 8, 1, 4];
let array_3 = [6, 8, 1, 4, 5];
let res = sum(array);
res *= 2;
console.log("результат:" + res);
// let res = sum(array_2);
// let res = sum(array_3);*/

/*alert("Хороша погода");
let data = confirm("ти дома?");
if (data) {
  alert("ти молодець");
}
let dat = prompt("скільки Вам років", 20);
console.log(dat);*/

/*let person = null;
if (confirm("ви впевнені")) {
  person = prompt("Введіть Імя");
  alert("Привіт," + person);
} else {
  alert("Ви нажали Отмена");
}*/
