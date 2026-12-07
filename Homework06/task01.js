// Task_01
// У масиві зберігаються значення середньодобової температури за певний період. 
// Напишіть програму, яка визначає кількість днів, коли температура була вищою, ніж у попередній день, 
// найбільше підвищення температури між двома сусідніми днями та номери днів, між якими відбулося це підвищення. 
// Якщо температура жодного разу не підвищувалася, виведіть відповідне повідомлення.

const temperatures = [20, 22, 21, 23, 25, 29, 26, 28, 27]; // приклад масиву температур

let countIncreaseDays = 0;
let maxIncrease = 0;
let fromDay = 0;
let toDay = 0;

for (let i = 1; i < temperatures.length; i++) {
    const diff = temperatures[i] - temperatures[i - 1];
    if (diff > 0) {
        countIncreaseDays++;
        if (diff > maxIncrease) {
            maxIncrease = diff;
            fromDay = i;
            toDay = i + 1;
        }   
    }
}

if (countIncreaseDays === 0) {
  console.log("Температура жодного разу не підвищувалася.");
} else {
  console.log("Днів із підвищенням:", countIncreaseDays);
  console.log("Найбільше підвищення:", maxIncrease, "°C");
  console.log("Між днями:", fromDay, "і", toDay);
}