// const car = {
//   model: "Tesla",
//   year: 2023,
// };

// //Із javascript в JSON(робить обєкт в строку і в лапках)
// const json = JSON.stringify(car);
// console.log(json); // "model":"Tesla","year":2023
// //Із JSON в javascript(із строки робить обєкт)
// const parsed = JSON.parse(json);
// console.log(parsed); // model: 'Tesla', year: 2023
//ПО  СЕТИ МИ НЕ МОЖЕМО ПЕРЕДАВАТИ JAVASCRIPT ОБЄКТ, А JSON МОЖНА

// const list = document.querySelector('#list')
const list = document.getElementById("list");
const filter = document.getElementById("filter");
let USERS = [];

filter.addEventListener("input", (event) => {
  const value = event.target.value.toLowerCase();
  const filteredUsers = USERS.filter((user) => {
    return user.name.toLowerCase().includes(value);
  });
  render(filteredUsers);
});

async function start() {
  list.innerHTML = "Loading ........";
  try {
    // const resp = await fetch("ht1tps://jsonplaceholder.typicode.com/users");
    const resp = await fetch("https://jsonplaceholder.typicode.com/users");
    const data = await resp.json(); //із https получим масив(распарсим)
    // console.log(resp);
    // console.log(data);
    setTimeout(() => {
      USERS = data;
      render(data);
    }, 2000);
  } catch (err) {
    list.style.color = "red";
    list.innerHTML = err.message;
  }
}

function render(users = []) {
  if (users.length === 0) {
    list.innerHTML = "No users find";
  } else {
    const html = users.map(toHTML).join("");
    list.innerHTML = html;
  }
}

function toHTML(user) {
  return `
    <li class="list-group-item">${user.name}</li>
    `;
}

start();
