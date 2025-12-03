const person = {
  name: "Myroslav", //ключ:значення обєкта
  age: 40,
  language: ["en", "ua"],
  girl: true,
  address: {
    city: "Zakarpattja",
    street: "Golikova",
  },
  "complex key": "complex value", //ключ:значення обєкта
  [1 + 2]: "computed value", //3:"computed value"
  ["key_" + 21 * 2]: "computed value", //key_42:"computed value"
  greet() {
    console.log("Greet from person", this);
  },
  arrow: () => {
    console.log("Person Arrow", this);
  },
  info() {
    // console.log("Person-name", person.name); //Myroslav
    console.log("Person-name", this.name); //Myroslav
    // console.log(this); //цей обєкт person
  },
};
console.log(person);
person.greet();
person.arrow();
person.info();

// console.log(person.address); //получим з обєкта person з ключа address ЗНАЧЕННЯ{city: 'Zakarpattja', street: 'Golikova'}
// console.log(person["address"]);  //те саме що зверху
// const addressKey = "address";
// console.log(person[addressKey]); //те саме що зверху

// person.age++;
// person.language.push("de");
// console.log(person.age); //41
// console.log(person.language); //['en', 'ua', 'de']

// person.address = undefined; // зробить address undefined
// delete person.address; // видалить з обэкта address

//Destructoring(Деструктуризація)
// const age = person.age;
// const name = person.name;
// const language = person.language;
//АЮО
// const name = "petr";
// const { age, name: firstName = "oleh", language } = person;  // деструктуризація
// console.log(language, age, name, firstName);

// for (let key in person) {
//   console.log(key); // перелік всіх ключів
//   console.log(person[key]); // перелік всіх ключів і значень
// }

// const keys = Object.keys(person);
// console.log(keys); //'3', 'name', 'age', 'language', 'girl', 'address', 'complex key', 'key_42', 'greet', 'arrow', 'info']-масив з ключів обєкта
//АБО
// Object.keys(person).forEach((key) => {
//   console.log(person[key]);
// });

const logger = {
  keys(obj) {
    console.log("Object keys:", Object.keys(this));
  },

  keysAndValues() {
    Object.keys(this).forEach((key) => {
      console.log("Key:", key);
      console.log("Value:", this[key]);
    });
  },
};
// logger.keys(); //['keys', 'keysAndValues']
// const bound = logger.keys.bind(person);
// bound();  //['3', 'name', 'age', 'language', 'girl', 'address', 'complex key', 'key_42', 'greet', 'arrow', 'info']
//АБО
// logger.keys.bind(person)(); //bind-вбудований метод функцій у JavaScript, який створює нову функцію з прив'язаним контекстом виконання (this), з попередньо встановленими аргументами.
// logger.keys.call(person); //call - це вбудований метод функцій у JavaScript, який дозволяє викликати функцію з вказаним контекстом виконання (this) та індивідуальними аргументами.
// logger.keys.apply(person); //apply - це вбудований метод функцій у JavaScript, який дозволяє викликати функцію з вказаним контекстом виконання (this) та передати аргументи у вигляді масиву або об'єкта, схожого на масив.

class Person {
  constructor(name, age) {
    this.name = name ?? "undefined name";
    this.age = age ?? "undefined age"; //Person {name: 'Myroslav', age: 'undefined age'}
  } //Створюється клас Person з конструктором, який приймає параметри name та age
  // Створюється новий екземпляр класу Person без передачі аргументів у конструктор
  // Оскільки аргументи не передані, властивості name та age будуть мати значення undefined
  // Об'єкт newPerson виводиться в консоль

  sayHello() {
    console.log("Hello from", this.name);
  }
}
// const newPerson = new Person();  //Person {name: undefined, age: undefined}
const newPerson = new Person("Myroslav"); //Person {name: 'Myroslav', age: 40}
console.log(newPerson);
// console.log(newPerson.age);  //40
// console.log(newPerson.name);  //Myroslav
const person1 = new Person("Myroslav", 40);
const person2 = new Person("Elena", 80);

person1.sayHello(); //Hello from Myroslav
person2.sayHello(); //Hello from Elena
