//Task_03
//Створіть масив цілих чисел: const original = [10, 20, 30, 40, 50];
//  Створіть три додаткові прив'язки: reference, copy1 та copy2.
//  Для ініціалізації reference використайте звичайне присвоєння, для створення copy1- метод slice(),
//  для створення copy2метод Array.from(). Виконайте такі операції: 
// 1. Змініть перший елемент масиву через reference на 100. 
// 2. Змініть другий елемент масиву copy1 на 200. 
// 3. Додайте до масиву copy2 значення 60. 
// 4. Виведіть усі чотири масиви та порівняйте їх за допомогою операторів == та ===. 
// 5. Очистіть масив через прив'язку reference, присвоївши властивості length значення 0. 
// 6. Повторно виведіть усі масиви.
const original = [10, 20, 30, 40, 50];
const reference = original;
const copy1 = original.slice();
const copy2 = Array.from(original);

reference[0] = 100;
copy1[1] = 200;
copy2.push(60);
console.log("Original:", original);
console.log("Reference:", reference);
console.log("Copy1:", copy1);
console.log("Copy2:", copy2);
console.log("Original == Reference:", original == reference);
console.log("Original === Reference:", original === reference);
console.log("Original == Copy1:", original == copy1);
console.log("Original === Copy1:", original === copy1);
console.log("Original == Copy2:", original == copy2);
console.log("Original === Copy2:", original === copy2);

reference.length = 0;
console.log("original:", original);
console.log("reference:", reference);
console.log("copy1:", copy1);
console.log("copy2:", copy2);