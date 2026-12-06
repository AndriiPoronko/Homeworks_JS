//Task_01
// Визначте кількість парних і непарних цифр заданого цілого додатного числа, обчисліть їхні суми та встановіть,
//  яка із сум більша. Якщо суми однакові, виведіть відповідне повідомлення. 
//  Для розв'язання задачі використайте цикл while та умовну конструкцію if...else.

const number = 34534634699;
let temp = number;
let evenNumCount = 0;
let oddNumCount = 0; 
let evenSum = 0;
let oddSum = 0;

while (temp > 0) {
    let digit = temp % 10;
    if (digit % 2 === 0) {
        evenNumCount++;
        evenSum += digit;
    } else {
        oddNumCount++;
        oddSum += digit;
    }
    temp = (temp - digit) / 10;
}

if (evenSum > oddSum) {
    console.log("Сума парних цифр більша.");
} else if (oddSum > evenSum) {
    console.log("Сума непарних цифр більша.");
} else {
    console.log("Суми парних і непарних цифр однакові.");
}

//Task_02
// Транспортна компанія пропонує три способи доставки вантажу: стандартний, експрес та міжнародний. 
// Вартість доставки одного кілограма становить відповідно 20, 35 та 60 грн. 
// Якщо маса вантажу перевищує 10 кг, надається знижка 5%, якщо перевищує 20 кг — 10%. 
// Для міжнародної доставки додатково стягується фіксований збір у розмірі 150 грн, на який знижка не поширюється.
const type = "standard"; // standard, express, international
const weight = 19;
let price;

switch (type) {
    case "standard":
      price = 20;
      break;
    case "express":
      price = 35;
      break;
    case "international":
      price = 60;
      break;
    default:
      price = 0;
  }

  if (weight > 10 && weight <= 20) {
    price *= 0.95;
    price *= weight;
  } else if (weight > 20) {
    price *= 0.90;
    price *= weight;
  }

  if (type === "international") {
    price += 150;
  }

  console.log(`Вартість доставки: ${price} грн`);
