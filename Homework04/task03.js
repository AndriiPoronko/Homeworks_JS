//Task03
// Сформуйте послідовність цілих чисел у заданому діапазоні від min до max включно. 
// Залежно від заданого режиму відбору визначте числа, які відповідають одній із таких умов: 
// • режим 1 —числа, кратні 3, але не кратні 5; 
// • режим 2 —числа, кратні одночасно 3 та 5; 
// • режим 3 —числа, кратні 3 або 5, але не обом одночасно. 
// Виведіть числа, які відповідають обраному критерію, визначте їхню кількість, суму та середнє арифметичне. 
// Передбачте перевірку коректності режиму відбору та меж діапазону, а також ситуацію, коли жодне число не відповідає заданій умові. 
// Використайте цикл for, конструкцію switch та складені логічні вирази.

let min = 1;
const max = 3;
const mode = 2;
let count = 0;
let sum = 0;

if (min > max || mode < 1 || mode > 3) {
    console.log("Некоректні дані.");
}

switch (mode) {
    case 1:
        count = 0;
        sum = 0;
        while (min <= max) {
            if (min % 3 === 0 && min % 5 !== 0) {
                count++;
                sum += min;
            }
            min++;
        }
        if (count > 0) {
            console.log("Числа, кратні 3, але не кратні 5:");
            console.log("Кількість:", count);
            console.log("Сума:", sum);
            console.log("Середнє арифметичне:", count > 0 ? sum / count : 0);
        }
        break;
    case 2:
        count = 0;
        sum = 0;
        while (min <= max) {
            if (min % 3 === 0 && min % 5 === 0) {
                count++;
                sum += min;
            }
            min++;
        }
        if (count > 0) {
            console.log("Числа, кратні одночасно 3 та 5:");
            console.log("Кількість:", count);
            console.log("Сума:", sum);
            console.log("Середнє арифметичне:", count > 0 ? sum / count : 0);
        }
        break;
    case 3:
        count = 0;
        sum = 0;
        while (min <= max) {
            if ((min % 3 === 0 || min % 5 === 0) && !(min % 3 === 0 && min % 5 === 0)) {
                count++;
                sum += min;
            }
            min++;
        }
        if(count > 0) {
            console.log("Числа, кратні 3 або 5, але не обом одночасно:");
            console.log("Кількість:", count);
            console.log("Сума:", sum);
            console.log("Середнє арифметичне:", count > 0 ? sum / count : 0);
        }
        break;
}
if (count === 0) {
    console.log("Жодне число не відповідає заданій умові.");
}