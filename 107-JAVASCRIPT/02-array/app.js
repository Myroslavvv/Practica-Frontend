//===theory
/*const array = [14, 24, 34, 54, 10, 15]; //масив-контейнер зберігає змінні
const arrayString = ["a", "b", "c"];
// const array = new Array(1, 2, 3, 4, 5); //старий варіант

console.log(array);
console.log(arrayString);
// console.log(array.length); //довж.масива
console.log(array[0]); //получим перший індекс 14
console.log(array[array.length - 1]); //получим останній індекс 15
array[0] = "Privet"; //присвоїли 0-му індексу 'Privet'
console.log(array);
array[array.length] = "becon"; //додає в кінці елемент ['Privet', 24, 34, 54, 10, 15, 'becon']
console.log(array);*/

const inputElement = document.getElementById("title");
const createBtn = document.getElementById("create");
const listElement = document.getElementById("list");

// console.log(inputElement.value);

// const notes = ["Записати блок про мисиви", "теорія обєктів"]; //створили масив,елем.якого будемо викликати

// function render() {
// for (let i = 0; i < notes.length; i++) {
// listElement.insertAdjacentHTML("beforeend", getNoteTemplate(notes[i]));
// console.log(i);
// }
//або
// for (let note of notes) {
// listElement.insertAdjacentHTML("beforeend", getNoteTemplate(note));
// }

// listElement.insertAdjacentHTML("beforeend", getNoteTemplate(notes[0]));
// listElement.insertAdjacentHTML("beforeend", getNoteTemplate(notes[1]));
// `
//     <li class="list-group-item d-flex justify-content-between align-items-center">
//         <span>${inputElement.value}</span>
//         <span>
//             <span class="btn btn-small btn-success">&check;</span>
//             <span class="btn btn-small btn-danger">&times;</span>
//         </span>
//     </li>
// `
// );
// }
// render();

createBtn.onclick = function () {
  if (inputElement.value.length === 0) {
    return;
    //якщо в input пусто,то строка пуста не додається
  }
  //   listElement.innerHTML = inputElement.value;
  //   listElement.innerHTML = `
  //     <li class="list-group-item d-flex justify-content-between align-items-center">
  //         <span>${inputElement.value}</span>
  //         <span>
  //             <span class="btn btn-small btn-success">&check;</span>
  //             <span class="btn btn-small btn-danger">&times;</span>
  //         </span>
  //     </li>
  //     `;
  listElement.insertAdjacentHTML(
    "beforeend",
    getNoteTemplate(inputElement.value)
  );
  // `
  //     <li class="list-group-item d-flex justify-content-between align-items-center">
  //         <span>${inputElement.value}</span>
  //         <span>
  //             <span class="btn btn-small btn-success">&check;</span>
  //             <span class="btn btn-small btn-danger">&times;</span>
  //         </span>
  //     </li>
  // `
  // );
  inputElement.value = ""; //після натиск.додати строка input буде пуста
};
//onclick-(обработчик-событий),функцію-обробник, яка виконається при натисканні.
//innerHTML-Властивість, яка дозволяє читати або змінювати HTML-вміст елемента.Якщо написати listElement.innerHTML = "Текст"; → в середині listElement з’явиться цей текст
//inputElement.value-записуємо у вміст listElement значення (value) з inputElement при натиск.createBtn.onclick
//КОРОТКО:Коли користувач натискає на кнопку createBtn:Виконується функція.Вона бере значення з поля введення (inputElement.value).Записує це значення всередину елемента listElement через .innerHTML.
//listElement-Змінна, яка зберігає посилання на HTML-елемент (наприклад, <ul>, <div> чи будь-який інший).Тобто це куди ми будемо вставляти новий HTML-код.
//insertAdjacentHTML-метод об’єкта DOM (будь-якого HTML-елемента).Він дозволяє додати HTML-код у певне місце відносно елемента.На відміну від innerHTML, він не переписує вміст, а вставляє додатково.В дужках передаємо аргументи."beforeend" → у кінці всередині елемента.
//КОРОТКО: вставить новий HTML-рядок (<li>Привіт</li>) в кінець всередину listElement

function getNoteTemplate(title) {
  return `
		<li class="list-group-item d-flex justify-content-between align-items-center">
			<span>${title}</span>
			<span>
				<span class="btn btn-small btn-success">&check;</span>
				<span class="btn btn-small btn-danger">&times;</span>
			</span>
		</li>
    `;
}

/*Objects*/
/*const person = {
  firstName: "Myroslav",
  lastName: "Vorobec",
  year: 1985,
  hasGirl: true,
  languages: ["ua", "eng", "de"],
  getFullName: function () {
    console.log(person.firstName + " " + person.lastName);
  },
};
// console.log(typeof person); //object
console.log(person.year); //1985
console.log(person["languages"]); //(3) ['ua', 'eng', 'de']
console.log(person["lastName"]); //Vorobec
person.getFullName();*/

const notes = [
  //масив складається з обєктів у кругл.душках{}
  {
    title: "Записати блок про мисиви",
    completed: false,
  },
  {
    title: "теорія обєктів",
    completed: true,
  },
];

function render() {
  listElement.innerHTML = "";
  if (notes.length === 0) {
    listElement.innerHTML = "<p>нема елементів<p>";
  }
  for (let i = 0; i < notes.length; i++) {
    listElement.insertAdjacentHTML("beforeend", getNoteTemplate(notes[i], i));
  }
}
render();

createBtn.onclick = function () {
  if (inputElement.value.length === 0) {
    return;
    //createBtn → змінна з посиланням на HTML-кнопку
    //.onclick → властивість, яка зберігає функцію, що виконується при кліку.
    //function () { ... } → анонімна функція(без назви), яка виконається при кліку.
    //if → ключове слово, означає "якщо".
    //inputElement → змінна з посиланням на < input >.
    //value → значення, введене користувачем у поле вводу.
    //{ return; } → якщо умова виконується, функція закінчує роботу і нічого не робить(тобто порожній input ігнорується).
  }
  const newNote = {
    title: inputElement.value,
    completed: false,
  };
  // listElement.insertAdjacentHTML("beforeend", getNoteTemplate(newNote));
  notes.push(newNote);
  //notes → масив, де зберігаються всі нотатки.
  //.push() → метод масиву, який додає елемент у кінець.newNote → ми додаємо щойно створену нотатку.

  render();
  inputElement.value = ""; //після натиск.додати строка input буде пуста
};

listElement.onclick = function (event) {
  // console.log(event.target.dataset.index);};
  //dataset → об’єкт, що містить усі атрибути data-* з HTML-елемента
  //.index → звернення саме до атрибуту data - index.
  if (event.target.dataset.index) {
    const index = parseInt(event.target.dataset.index);
    const type = event.target.dataset.type;
    if (type === "toggle") {
      // console.log("toggle", index);
      notes[index].completed = !notes[index].completed;
      //notes[index] → доступ до елемента масиву за його номером.
      //completed → булеве поле нотатки, яке показує виконана чи ні (true / false).
    } else if (type === "remove") {
      // console.log("remove", index);
      notes.splice(index, 1);
      //.splice-Видаляє один елемент з масиву notes на позиції index,кількість 1
    }
    render();
  }
};

function getNoteTemplate(note, index) {
  console.log(note.completed);
  return `
		<li class="list-group-item d-flex justify-content-between align-items-center">
			<span class="${note.completed ? "text-decoration-line-through" : ""}">${
    note.title
  }</span>
			<span>
				<span class="btn btn-small btn-${
          note.completed ? "warning" : "success"
        }" data-index="${index}" data-type="toggle">&check;</span>
				<span class="btn btn-small btn-danger" data-index="${index}" data-type="remove">&times;</span>
			</span>
		</li>
    `;
}
