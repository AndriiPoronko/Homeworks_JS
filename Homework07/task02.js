// Task_02
// Розробіть програму для аналізу результатів вимірювання температури повітря. Кількість вимірювань заздалегідь невідома. 
// Функція аналізу повинна отримувати довільну кількість числових аргументів, перевіряти їхню коректність та визначати кількість вимірювань, 
// середню, мінімальну й максимальну температуру, а також кількість вимірювань із від'ємними значеннями. 
// Допустимим вважати діапазон температур від −50 до +50 °C. Результати аналізу повернути у вигляді об'єкта. 
// Якщо жодного аргументу не передано або хоча б одне значення є некоректним, функція повинна повернути null. 
// Продемонструйте два способи виклику функції: передавання окремих числових значень та передавання елементів раніше створеного масиву за допомогою Spread Syntax. 
// Додатково реалізуйте функцію визначення кількості переданих аргументів із використанням об'єкта arguments.

function analyzeTemperatures(...temps) {
  if (temps.length === 0) {
    return null;
  }

  let sum = 0;
  let min = temps[0];
  let max = temps[0];
  let negativeCount = 0;

  for (let i = 0; i < temps.length; i++) {
    const t = temps[i];

    if (typeof t !== "number" || t < -50 || t > 50) {
      return null;
    }

    sum += t;

    if (t < min) {
      min = t;
    }
    if (t > max) {
      max = t;
    }
    if (t < 0) {
      negativeCount++;
    }
  }

  return {
    count: temps.length,
    average: sum / temps.length,
    min: min,
    max: max,
    negativeCount: negativeCount,
  };
}
const result1 = analyzeTemperatures(-5, 3, 12, 0, -10, 20);
console.log(result1);

const tempetures = [-5, 3, 12, 0, -10, 20];
const result2 = analyzeTemperatures(...tempetures);
console.log(result2);