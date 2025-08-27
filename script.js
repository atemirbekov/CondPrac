let num = prompt("Enter a number");
if (num === null || num.trim() === "") {
  console.log("Invalid");
} else if (num > 10) {
  console.log("Число больше 10");
} else {
  console.log("Число меньше или равно 10");
}

let del = confirm("Would you like to delete the file?");
if (del) {
  console.log("Файл удален");
} else {
  console.log("Удаление отменено");
}

let age = prompt("What is your age");
if (age === null || age.trim() === "") {
  console.log("Invalid");
} else if (age < 18) {
  console.log("Вы еще подросток");
} else if (age > 30) {
  console.log("Вы взрослый");
} else {
  console.log("Вы молодой взрослый");
}

let number = prompt("Enter a number");
if (number === null || number.trim() === "") {
  console.log("Invalid");
} else {
  console.log(number % 2 === 0 ? "Четное число" : "Нечетное число");
}

let week = prompt("Enter a weekday number");
switch (week) {
  case "1":
    console.log("Monday");
    break;
  case "2":
    console.log("Tuesday");
    break;
  case "3":
    console.log("Wednesday");
    break;
  case "4":
    console.log("Thursday");
    break;
  case "5":
    console.log("Friday");
    break;
  case "6":
    console.log("Saturday");
    break;
  case "7":
    console.log("Sunday");
    break;
  default:
    console.log("Invalid");
    break;
}

let n1 = prompt("Enter number 1"),
  n2 = prompt("Enter number 2");
if (n1 === null || n1.trim() === "") {
  console.log("Invalid");
} else if (n2 === null || n2.trim() === "") {
} else if (n1 === n2) {
  console.log("Числа равны");
} else {
  console.log(n1 > n2 ? "Первое число больше" : "Второе число больше");
}

let season,
  month = prompt("Enter a month number");
switch (month) {
  case "12":
  case "1":
  case "2":
    season = "Winter";
    break;
  case "3":
  case "4":
  case "5":
    season = "Spring";
    break;
  case "6":
  case "7":
  case "8":
    season = "Summer";
    break;
  case "9":
  case "10":
  case "11":
    season = "Fall";
    break;
  default:
    season = "Invalid";
    break;
}
console.log(season);
