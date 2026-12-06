//Task01
// Створіть три масиви довжиною 10, використовуючи різні способи створення: літерал масиву, конструктор Array та метод Array.from(). 
// Перший масив заповніть цілими числами від 1 до 10 під час його створення. 
// Другий і третій масиви спочатку створіть із заданою довжиною, не зазначаючи значень елементів. 
// Виведіть у консоль вміст кожного масиву, його довжину та результати перевірки наявності елемента з індексом 0 за допомогою Object.hasOwn(). 
// Заповніть другий масив квадратами чисел від 1 до 10, а третій першими десятьма парними натуральними числами, використовуючи цикли. 
// Для кожного масиву виведіть перший, останній та передостанній елементи. Використайте звернення за індексом та метод at(). 
// Перевірте тип кожного масиву за допомогою оператора typeof та методу Array.isArray().

const arr1 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
const arr2 = new Array(10);
const arr3 = Array.from({ length: 10 });

console.log(arr1, arr1.length, Object.hasOwn(arr1, 0));
console.log(arr2, arr2.length, Object.hasOwn(arr2, 0));
console.log(arr3, arr3.length, Object.hasOwn(arr3, 0));

for (let i = 0; i < arr2.length; i++) {
  arr2[i] = (i + 1) * (i + 1);
}
for (let i = 0; i < arr3.length; i++) {
  arr3[i] = (i + 1) * 2;
}
console.log(arr1[0], arr1[arr1.length - 1], arr1[arr1.length - 2]);
console.log(arr2[0], arr2[arr2.length - 1], arr2[arr2.length - 2]);
console.log(arr3[0], arr3[arr3.length - 1], arr3[arr3.length - 2]);

console.log(arr1.at(0), arr1.at(-1), arr1.at(-2));
console.log(arr2.at(0), arr2.at(-1), arr2.at(-2));
console.log(arr3.at(0), arr3.at(-1), arr3.at(-2));  

console.log(typeof arr1, Array.isArray(arr1));
console.log(typeof arr2, Array.isArray(arr2));
console.log(typeof arr3, Array.isArray(arr3));