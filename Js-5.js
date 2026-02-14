let drink = prompt('Напиши свій напій');
switch (drink) {
  case 'Кава':
    console.log('Ви обрали каву');
    break;
  case 'Чай':
    console.log('Ви обрали чай');
    break;
  case 'Сік':
    console.log('Ви обрали сік');
    break;
  default:
    console.log('Невідомий варіант');
}

let day = prompt('Введіть день тижня').toLowerCase();
switch (day) {
  case 'понеділок':
  case 'вівторок':
  case 'середа':
  case 'четвер':
  case 'пʼятниця':
    console.log('Це робочий день');
    break;

  case 'субота':
  case 'неділя':
    console.log('Це вихідний день');
    break;

  default:
    console.log('такого дня не існує');
}

let month = Number(prompt('Введи число місяця'));

switch (month) {
  case 12:
  case 1:
  case 2:
    console.log('Зима');
    break;

  case 3:
  case 4:
  case 5:
    console.log('Весна');
    break;

  case 6:
  case 7:
  case 8:
    console.log('Літо');
    break;

  case 9:
  case 10:
  case 11:
    console.log('Осінь');
    break;
  default:
    console.log('Такого місяця не існує');
}

let color = prompt('Введіть колір (червоний, жовтий, зелений)');

switch (color) {
  case 'червоний':
    console.log('стоп');
    break;
  case 'зелений':
    console.log('йти');
    break;
  case 'жовтий':
    console.log('чекати');
    break;
  default:
    console.log('Невідомий колір');
}

let num1 = Number(prompt('Введіть перше число'));
let num2 = Number(prompt('Введіть друге число'));
let operator = prompt('Введіть оператор (+, -, *, /)');
let result;
switch (operator) {
  case '+':
    result = num1 + num2;
    break;

  case '-':
    result = num1 - num2;
    break;

  case '*':
    result = num1 * num2;
    break;

  case '/':
    if (num2 === 0) {
      console.log('Помилка: ділення на нуль');
      break;
    }
    result = num1 / num2;
    break;

  default:
    console.log('Невідомий оператор');
}

console.log(result)
