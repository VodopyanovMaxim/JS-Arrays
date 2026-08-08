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
