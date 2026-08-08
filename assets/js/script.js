console.group("Task 1");
let array1 = [1, 5, 7, 2, 2, 4, 9];
console.log(
  `Видалено перший: ${array1.shift()}, видалено останній ${array1.pop()}`,
);
array1.unshift(7);
array1.push(6);
const array1Copy1 = [...array1];
const array1Copy2 = Array.from(array1);
const array1CopyRange = Array.from(array1).splice(0, 4);
console.log(
  `Скопійований з масиву ${array1} діапазон ${array1CopyRange} індексів масиву від 0 до 3 включно `,
);
console.groupEnd();

console.group("Task 2");
console.group("2.1");
let array2 = [1, 2, 3, 4, 5, 6, 7, 8, 9];
for (let i = 0; i < array2.length; i++) {
  if (i % 2 === 0) {
    console.log(`${array2[i]} з індексом ${i}`);
  }
}
console.groupEnd();
console.group("2.2");
array2 = [2, 2, 3, 4, 5, 6, 7, 8, 9];
let result = array2[0];
for (let i = 1; i < array2.length; i++) {
  result *= array2[i];
}
console.log(`Результат добутку всіх елементів масиву дорівнює ${result}`);
console.groupEnd();
console.group("2.3");
array2 = [2, 14, -3, -11, 5, -2, 9, 0];
result = 0;
for (let i = 0; i < array2.length; i++) {
  if (array2[i] >= 0) {
    result += 1;
  }
}
console.log(`Кількість додатних елементів в масиві дорівнює ${result}`);
console.groupEnd();
console.groupEnd();

console.group("Task 3");
console.group("3.1");
let array3 = [-1, 5, 0, 9, -10];
const array3filtered = array3.filter((e) => e !== 0);
console.log(`Масив ${array3} без нульових чисел: ${array3filtered}`);
console.groupEnd();
console.group("3.2");
array3 = [99, 5, 0, 9, 30];
const array3mapped = array3.map((e) => e / 100);
console.log(`Елементи масиву ${array3} поділені на 100: ${array3mapped}`);
console.groupEnd();
console.group("3.3");
array3 = [1, 2, 3, 4, 5];
array3.forEach((e) => {
  console.log(Math.pow(e, 3));
});
console.groupEnd();
console.group("3.4");
function checkForSquare(arr) {
  const idx = arr.findIndex((e) => Math.sqrt(e) === 100);
  if (idx === -1) {
    return false;
  }
  arr.splice(idx, 1);
  return true;
}
array3 = [10, 100, 1000, 10000, 999];
console.log(
  `Масив до аналізу: ${array3}\n${checkForSquare(array3) ? "Елемент знайдено та видалено" : "Елемент не знайдено"}: ${array3}`,
);
array3 = [10, 100, 1000, 999, 999];
console.log(
  `Масив до аналізу: ${array3}\n${checkForSquare(array3) ? "Елемент знайдено та видалено" : "Елемент не знайдено"}: ${array3}`,
);
console.groupEnd();
console.group("3.5");
array3 = [1, 25, 40, 90, 50, 41, 39, -39, 21];
let index = array3.find((e) => e > 50);
console.log(`${index}`);
array3 = [1, 25, 40, 41, 39, -39, 21];
index = array3.find((e) => e > 50);
console.log(`${index}`);
console.groupEnd();
console.groupEnd();
