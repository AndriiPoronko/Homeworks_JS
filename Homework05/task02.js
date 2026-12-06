//Task_02
//Створіть масив із початковими значеннями: const data = [10, 20, 30, 40, 50]; 
// Послідовно виконайте такі операції: 
// 1. Додайте в кінець масиву дробове число 2.5. 
// 2. Додайте рядкове значення "JavaScript". 
// 3. Присвойте елементу з індексом 10 значення 100. 
// 4. Зменште довжину масиву до 4. 
// 5. Збільште довжину масиву до 7. 
// 6. Очистіть масив за допомогою властивості length. 
// 7. Повторно встановіть довжину масиву, що дорівнює 3. 
// Після кожної операції виводьте вміст масиву, його довжину та кількість наявних індексованих елементів. 
// Для визначення кількості наявних елементів використайте цикл for та метод Object.hasOwn().

const data = [10, 20, 30, 40, 50];
data.push(2.5);
console.log(data, data.length, Object.keys(data).length);
data.push("JavaScript");
console.log(data, data.length, Object.keys(data).length);
data[10] = 100;
console.log(data, data.length, Object.keys(data).length);
data.length = 4;
console.log(data, data.length, Object.keys(data).length);
data.length = 7;
console.log(data, data.length, Object.keys(data).length);
data.length = 0;
console.log(data, data.length, Object.keys(data).length);
data.length = 3;
console.log(data, data.length, Object.keys(data).length);