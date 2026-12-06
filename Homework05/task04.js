//Task_04
//Розробіть програму, яка моделює опрацювання черги замовлень в інтернет-магазині. 
// Кожне замовлення представлене унікальним числовим ідентифікатором. 
// Початковий стан черги: const orders = [101, 102, 103, 104, 105]; 
// Послідовно виконайте такі операції: 
// 1. Додайте в кінець черги нові замовлення 106та 107. 
// 2. Додайте на початок черги пріоритетне замовлення 108. 
// 3. Опрацюйте перше замовлення, видаливши його з черги та зберігши його ідентифікатор в окремій змінній. 
// 4. Скасуйте останнє замовлення черги. 
// 5. Знайдіть замовлення 103 та видаліть його незалежно від поточної позиції в черзі. 
// 6. Перевірте наявність замовлення 105. Якщо воно існує, перемістіть його на початок черги. 
// 7. Створіть окремий масив, який містить перші три замовлення поточної черги, не змінюючи її. 
// Використайте методи push(), pop(), shift(), unshift(), indexOf(), includes(), splice() та slice(). 
// Після кожної операції виводьте поточний стан черги та кількість замовлень.
const orders = [101, 102, 103, 104, 105];
orders.push(106, 107);
console.log(orders, "кількість:", orders.length);
orders.unshift(108);
console.log(orders, "кількість:", orders.length);
const processed = orders.shift();
console.log("Опрацьоване замовлення:", processed);
console.log(orders, "кількість:", orders.length);
const canceled = orders.pop();
console.log("Скасоване замовлення:", canceled);
console.log(orders, "кількість:", orders.length);
const index103 = orders.indexOf(103);
if (index103 !== -1) {
  orders.splice(index103, 1);
}
console.log(orders, "кількість:", orders.length);
if (orders.includes(105)) {
  const index105 = orders.indexOf(105);
  const order105 = orders.splice(index105, 1)[0];
  orders.unshift(order105);
}
console.log(orders, "кількість:", orders.length);
const firstThree = orders.slice(0, 3);
console.log("Перші три замовлення:", firstThree);
console.log(orders, "кількість:", orders.length);