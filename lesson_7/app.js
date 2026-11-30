// Алгоритм Луна

const myBankCard = "4512 5878 1545 4856";

// 1. Разделить на первый-второй [6 8 5 5 8 8 2 5] [5 4 4 1 7 5 1 4]
// 2. Суммируем все вторые: результат Х
// 3. Суммируем все первые (число умножить на 2 и сложить сумму цифр) результат У
//          6 * 2 = 12 = 1 + 2 = 3
// 4. Сложить Х + У
// 5. Проверить что (Х + У) % 10 без остатка

function checkCardByLuhn(bankCard) {
  bankCard = bankCard.replaceAll(" ", "");

  const firstGroup = [];
  const secondGroup = [];

  // const reversedBankCard = bankCard.split('').reverse().join('');
  const reversedBankCard = reverseString(bankCard);

  for (let i = 0; i < reversedBankCard.length; i++) {
    if (i % 2 === 0) {
      firstGroup.push(Number(reversedBankCard[i]));
    } else {
      secondGroup.push(Number(reversedBankCard[i]));
    }
  }

  console.log("First group:", firstGroup);
  console.log("Second group:", secondGroup);

  let firstGroupSum = 0; // 47
  for (const num of firstGroup) {
    firstGroupSum += num;
  }

  let secondGroupSum = 0; // 35
  for (const num of secondGroup) {
    const doubleNum = num * 2;
    if (doubleNum > 9) {
      secondGroupSum += doubleNum - 9;
    } else {
      secondGroupSum += doubleNum;
    }
  }

  const totalSum = firstGroupSum + secondGroupSum;
  console.log(`${firstGroupSum} + ${secondGroupSum} = ${totalSum}`);
  return totalSum % 10 === 0;
}

function reverseString(text) {
  // slon - nols
  // 0123
  let result = "";

  for (let i = text.length - 1; i >= 0; i--) {
    result += text[i];
  }

  return result;
}


// Тесты

console.log("4512 5878 1545 4856 => ", 
    checkCardByLuhn("4512 5878 1545 4856") ? "Настоящая" : "Подделка");
console.log("4177 4901 7684 3011 => ", 
    checkCardByLuhn("4177 4901 7684 3011") ? "Настоящая" : "Подделка");

