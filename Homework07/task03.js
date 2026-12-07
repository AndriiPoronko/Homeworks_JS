// Task_03
// Задано масив цін товарів. Необхідно розробити програму, яка здійснює коригування цін на заданий відсоток. 
// Додатне значення відсотка означає підвищення ціни, від'ємне — зниження. За замовчуванням відсоток коригування становить 10%. 
// Допустимий діапазон коригування — від −100 до 100%. Реалізуйте функцію перевірки коректності масиву цін, 
// функцію коригування його елементів та функцію обчислення загальної вартості товарів. 
// Початковий масив повинен бути непорожнім і містити лише скінченні невід'ємні числові значення. 
// Продемонструйте два варіанти використання функції коригування цін: із передаванням початкового масиву та з передаванням його копії. 
// Виведіть стан масиву до та після виклику функції в обох випадках. 
// Для варіанта з передаванням копії сформуйте підсумковий результат у вигляді об'єкта, який містить початковий масив цін, скоригований масив, 
// загальну вартість товарів до та після коригування, а також різницю між цими вартостями.

function isValidPrices(prices) {
  if (!Array.isArray(prices) || prices.length === 0) {
    return false;
  }

  for (let i = 0; i < prices.length; i++) {
    if (typeof prices[i] !== "number" || !Number.isFinite(prices[i]) || prices[i] < 0) {
      return false;
    }
  }

  return true;
}

function totalCost(arr) {
  let result = 0;

  for (let i = 0; i < arr.length; i++) {
    result += arr[i];
  }

  return result;
}

function adjustPrices(arrPrices, percent = 10) {
  if (!isValidPrices(arrPrices)) {
    return null;
  }

  if (typeof percent !== "number" || percent < -100 || percent > 100) {
    return null;
  }

  for (let i = 0; i < arrPrices.length; i++) {
    arrPrices[i] = arrPrices[i] * (1 + percent / 100);
  }

  return arrPrices;
}

function adjustReport(arrPrices, percent = 10) {
  if (!isValidPrices(arrPrices)) {
    return null;
  }

  const adjusted = adjustPrices([...arrPrices], percent);

  if (adjusted === null) {
    return null;
  }

  const totalBefore = totalCost(arrPrices);
  const totalAfter = totalCost(adjusted);

  return {
    original: arrPrices,
    adjusted: adjusted,
    totalBefore: totalBefore,
    totalAfter: totalAfter,
    difference: totalAfter - totalBefore,
  };
}

const prices1 = [100, 250, 80, 40];
console.log("Варіант 1, до:", prices1);
adjustPrices(prices1, 20);
console.log("Варіант 1, після:", prices1);

const prices2 = [100, 250, 80, 40];
const copy = [...prices2];
console.log("Варіант 2, оригінал до:", prices2);
adjustPrices(copy, -20);
console.log("Варіант 2, оригінал після:", prices2);
console.log("Варіант 2, копія після:", copy);

console.log(adjustReport(prices2, -20));

