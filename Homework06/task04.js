// Task_04
// У масиві зберігаються результати тестування обладнання. Значення в діапазоні від 0 до 100 включно вважаються допустимими, решта — некоректними. 
// Напишіть програму, яка видаляє всі некоректні значення безпосередньо з початкового масиву, визначає кількість видалених елементів, 
// після чого збільшує всі допустимі значення на 10%, обмежуючи максимальний результат числом 100. 
// Реалізуйте також альтернативний варіант розв'язання задачі з формуванням нового масиву без зміни початкового. 
// Для обох варіантів забезпечте однаковий кінцевий результат.

const data = [45, 120, 80, -5, 100, 0, 95, 200, 60];
let removed = 0;

for (let i = data.length - 1; i >= 0; i--) {
  if (data[i] < 0 || data[i] > 100) {
    data.splice(i, 1);
    removed++;
  }
}
for (let i = 0; i < data.length; i++) {
  const increased = data[i] * 1.1;
  data[i] = increased > 100 ? 100 : increased;
}
console.log("Видалено:", removed);
console.log("Результат:", data);

const original = [45, 120, 80, -5, 100, 0, 95, 200, 60];
const result = [];
let removedCount = 0;

for (let i = 0; i < original.length; i++) {
  if (original[i] < 0 || original[i] > 100) {
    removedCount++;
    continue;
  }
  const increased = original[i] * 1.1;
  result.push(increased > 100 ? 100 : increased);
}

console.log("Видалено:", removedCount);
console.log("Результат:", result);
console.log("Початковий масив:", original);