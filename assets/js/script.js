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
