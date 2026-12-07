// Task_04
// Задано масив фінансових операцій за певний період. Додатні значення відповідають надходженням коштів, 
// від'ємні — витратам, нульові значення не належать до жодної із цих категорій. 
// Розробіть програму, яка перевіряє коректність вхідних даних, визначає загальну суму надходжень і витрат, 
// фінансовий баланс, кількість прибуткових та витратних операцій, найбільше надходження, найбільшу витрату та середню величину витрат. 
// Якщо операції відповідної категорії відсутні, для максимального та середнього показників цієї категорії необхідно повернути null. 
// Передбачте можливість визначення кількості витратних операцій, абсолютне значення яких перевищує заданий поріг. 
// За замовчуванням порогове значення становить 1000 грн. Виконайте функціональну декомпозицію задачі. 
// Кожну логічно завершену підзадачу реалізуйте у вигляді окремої функції. 
// Передбачте функцію комплексного аналізу, яка використовує інші функції для отримання необхідних показників та повертає результати у вигляді об'єкта, 
// а також окрему функцію формування та виведення фінансового звіту. У разі некоректності вхідних даних подальші обчислення не повинні виконуватися. 
// Початковий масив фінансових операцій має залишатися незмінним.
const operations = [5000, -1200, 300, -450, 0, 2000, -80, -1500];

function isValidOperations(arrOperations) {
  if (!Array.isArray(arrOperations) || arrOperations.length === 0) {
    return false;
  }

  for (let i = 0; i < arrOperations.length; i++) {

    if (typeof arrOperations[i] !== "number" || !Number.isFinite(arrOperations[i])) {
      return false;
    }
  }

  return true;
}

function sumIncome(arrOperations) {
  let sum = 0;
  for (let i = 0; i < arrOperations.length; i++) {
    if (arrOperations[i] > 0) {
      sum += arrOperations[i];
    }
  }
  return sum;
}

function sumExpenses(arrOperations) {
  let sum = 0;
  for (let i = 0; i < arrOperations.length; i++) {
    if (arrOperations[i] < 0) {
      sum += -arrOperations[i];
    }
  }
  return sum;
}

function countIncome(arrOperations) {
  let count = 0;
  for (let i = 0; i < arrOperations.length; i++) {
    if (arrOperations[i] > 0) {
      count++;
    }
  }
  return count;
}

function countExpenses(arrOperations) {
  let count = 0;
  for (let i = 0; i < arrOperations.length; i++) {
    if (arrOperations[i] < 0) {
      count++;
    }
  }
  return count;
}

function maxIncome(arrOperations) {
  let max = 0;
  for (let i = 0; i < arrOperations.length; i++) {
    if (arrOperations[i] > max) {
      max = arrOperations[i];
    }
  }
  return max === 0 ? null : max;
}

function maxExpense(arrOperations) {
  let max = 0;
  for (let i = 0; i < arrOperations.length; i++) {
    if (arrOperations[i] < max) {
      max = arrOperations[i];
    }
  }
  return max === 0 ? null : max;
}

function averageExpense(arrOperations) {
  const count = countExpenses(arrOperations);

  if (count === 0) {
    return null;
  }
  return sumExpenses(arrOperations) / count;
}

function countLargeExpenses(arrOperations, threshold = 1000) {
  let count = 0;
  for (let i = 0; i < arrOperations.length; i++) {
    if (arrOperations[i] < 0 && -arrOperations[i] > threshold) {
      count++;
    }
  }
  return count;
}

function analyzeOperations(arrOperations, threshold = 1000) {
  if (!isValidOperations(arrOperations)) {
    return null;
  }

  const income = sumIncome(arrOperations);
  const expenses = sumExpenses(arrOperations);

  return {
    income: income,
    expenses: expenses,
    balance: income - expenses,
    incomeCount: countIncome(arrOperations),
    expenseCount: countExpenses(arrOperations),
    maxIncome: maxIncome(arrOperations),
    maxExpense: maxExpense(arrOperations),
    averageExpense: averageExpense(arrOperations),
    threshold: threshold,
    largeExpenseCount: countLargeExpenses(arrOperations, threshold),
  };
}

function printReport(result) {
  if (result === null) {
    console.log("Некоректні вхідні дані. Аналіз не виконано.");
    return;
  }

  console.log("===== Фінансовий звіт =====");
  console.log("Надходження:", result.income, "грн");
  console.log("Витрати:", result.expenses, "грн");
  console.log("Баланс:", result.balance, "грн");
  console.log("Прибуткових операцій:", result.incomeCount);
  console.log("Витратних операцій:", result.expenseCount);
  console.log("Найбільше надходження:", result.maxIncome === null ? "немає" : result.maxIncome + " грн");
  console.log("Найбільша витрата:", result.maxExpense === null ? "немає" : result.maxExpense + " грн");
  console.log("Середня витрата:", result.averageExpense === null ? "немає" : result.averageExpense + " грн");
  console.log("Витрат понад " + result.threshold + " грн:", result.largeExpenseCount);
}

printReport(analyzeOperations(operations));
