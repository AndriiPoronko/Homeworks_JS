// Task_03
// У масиві зберігаються результати вимірювань, отримані від датчика. 
// Порожні позиції відповідають вимірюванням, які не були записані, а елементи зі значенням undefined — вимірюванням, 
// результат яких не вдалося визначити. Напишіть програму, яка окремо визначає кількість та індекси порожніх позицій і елементів зі значенням undefined. 
// Сформуйте новий масив коректних числових результатів, обчисліть їхню суму та середнє арифметичне. Початковий масив повинен залишитися незмінним.

const data = [12.5, , 7, undefined, 20, , 15.5, undefined, 5];
const emptyIndexes = [];
const undefinedIndexes = [];
const valid = [];
let sum = 0;

for (let i = 0; i < data.length; i++) {
  if (!Object.hasOwn(data, i)) {
    emptyIndexes.push(i);
  } else if (data[i] === undefined) {
    undefinedIndexes.push(i);
  } else if (typeof data[i] === "number") {
    valid.push(data[i]);
    sum += data[i];
  }
}
console.log("Порожніх позицій:", emptyIndexes.length, "індекси:", emptyIndexes);
console.log("Елементів undefined:", undefinedIndexes.length, "індекси:", undefinedIndexes);
console.log("Коректні значення:", valid);
console.log("Сума:", sum);
console.log("Середнє:", sum / valid.length);
console.log("Початковий масив:", data);