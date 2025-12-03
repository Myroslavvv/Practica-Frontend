// const num = 42; // integer
// const float = 42.42; //float
// const a = 10e3; // 10*10³=10 000
// const big= 1_000_000
// console.log(23 / undefined); //NaN

// const strInt = "42";
// const strFloat = "42.42";

// console.log(Number(strInt)); //42
// console.log(Number(strFloat)); //42
// console.log(+strInt, +strFloat); //42 42.42
// console.log(0.1 + 0.2); //0.30000000000000004
// console.log((0.1 + 0.2).toFixed(2)); //0.30 toFixed(2)-дві цифри після коми
// console.log(+(0.1 + 0.2).toFixed(4)); //0.3

//BigInt
// console.log(BigInt(Number.MAX_SAFE_INTEGER) + 94224980n);
// console.log(-42n);
// console.log(42.42n);  // error;
// console.log(10n-4);  // error;
// console.log(parseInt(10n) - 4); //parseInt-перетворює рядок у ціле число
// console.log(10n - BigInt(4)); // 6n
// console.log(5 / 2); // 2
// console.log(5n / 2n); //2n ціле число

//Math
const num = 4.9;
// console.log(Math.E); //2,7182
// console.log(Math.PI); //3,1415
// console.log(Math.sqrt(81)); //корінь з 81=9
// console.log(Math.pow(2, 3)); //2 в 3 степені=8
// console.log(Math.abs(-42)); //42 з мінуса плюс
// console.log(Math.max(15, 52, 4, 190, 40)); //190-покаже максимум
// console.log(Math.min(15, 52, 4, 190, 40)); //4-покаже мінімум
// console.log(Math.floor(num)); //4-округл.до МЕНЬШОГО цілого
// console.log(Math.ceil(num)); //5-округл.до БІЛЬШОГО цілого
// console.log(Math.round(num)); //5-округл.до БЛИЖНЬОГО цілого
// console.log(Math.trunc(num)); //4-тільки ціле число
// console.log(Math.random()); //случайне число до 1

function getRandomNumber(min, max) {
  return Math.round(Math.random() * (max - min + 1) + min);
}
const num1 = getRandomNumber(10, 100);
// console.log(num1);
