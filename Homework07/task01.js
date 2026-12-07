// Task_01
// Задано масив оцінок, отриманих студентами за результатами підсумкового тестування за 100-бальною шкалою. 
// Необхідно розробити програму, яка здійснює аналіз результатів тестування та формує підсумковий статистичний звіт. 
// Програма повинна виконувати операції: 
// перевіряти коректність вхідних даних: масив має бути непорожнім, а всі його елементи - числовими значеннями в діапазоні від 0 до 100;
// визначати загальну кількість студентів; 
// обчислювати суму оцінок та середній бал; 
// визначати мінімальну та максимальну оцінки; 
// визначати кількість студентів, які подолали та не подолали прохідний бал; 
// визначати кількість студентів, які отримали відмінний результат; 
// обчислювати відсоток студентів, які успішно пройшли тестування; 
// формувати та виводити підсумковий статистичний звіт
// Прохідний бал становить 60, відмінним вважається результат від 90 до 100 балів включно. 
// Значення цих критеріїв необхідно визначити окремими змінними, передбачивши можливість їх подальшої зміни. 
// У разі некоректності вхідних даних програма повинна вивести відповідне повідомлення та припинити обробку результатів

const scores = [85, 92, 55, 70, 100, 48, 90, 63, 77, 59];
const passScore = 60;
const excellentScore = 90;
const maxScore = 100;

function isValidScores(arr, max) {
  if (arr.length === 0) {
    return false;
  }

  for (let i = 0; i < arr.length; i++) {
    if (typeof arr[i] !== "number" || Number.isNaN(arr[i]) || arr[i] < 0 || arr[i] > max) {
      return false;
    }
  }

  return true;
}

function calculateStats(arr, passScore, excellentScore) {
  const total = arr.length;
  let sum = 0;
  let min = arr[0];
  let max = arr[0];
  let passed = 0;
  let excellent = 0;

  for (let i = 0; i < total; i++) {

    sum += arr[i];

    if (arr[i] < min) {
      min = arr[i];
    }
    if (arr[i] > max) {
      max = arr[i];
    }
    if (arr[i] >= passScore) {
      passed++;
    }
    if (arr[i] >= excellentScore) {
      excellent++;
    }
  }

  return {
    total: total,
    sum: sum,
    average: sum / total,
    min: min,
    max: max,
    passed: passed,
    failed: total - passed,
    excellent: excellent,
    successPercent: passed / total * 100,
  };
}

function printReport(stats, passScore, excellentScore) {
  console.log("===== Статистичний звіт =====");
  console.log("Кількість студентів:", stats.total);
  console.log("Сума оцінок:", stats.sum);
  console.log("Середній бал:", stats.average);
  console.log("Мінімальна оцінка:", stats.min);
  console.log("Максимальна оцінка:", stats.max);
  console.log("Подолали прохідний бал (" + passScore + "):", stats.passed);
  console.log("Не подолали прохідний бал:", stats.failed);
  console.log("Відмінний результат (від " + excellentScore + "):", stats.excellent);
  console.log("Відсоток успішних:", stats.successPercent + "%");
}

function analyzeScores(passScore, excellentScore, maxScore, ...scores) {
  if (!isValidScores(scores, maxScore)) {
    console.log("Некоректні вхідні дані. Обробку припинено.");
    return;
  }

  const stats = calculateStats(scores, passScore, excellentScore);
  printReport(stats, passScore, excellentScore);
}

analyzeScores(passScore, excellentScore, maxScore, ...scores);
