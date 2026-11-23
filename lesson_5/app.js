// Функции

// console.log("Mbank name =>", getMbankName("Testov", "Test"));
// console.log("Demir name => ", getDemirName("Demirov", "Demir"));

// 1. function declaration

// default params - параметры по умолчанию
function getMbankName(surname = "", name = "") {
  if (!surname) {
    return "";
  }
  //   if (!surname || !name) {
  //     return "";
  //   }
  return name + " " + surname[0] + ".";
}

function getMbankName2(surname, name) {
  if (surname && name) {
    return name + " " + surname[0] + ".";
  }

  return "";
}

const myName = getMbankName("Kiselev", "Evgeniy");
console.log("Mbank name =>", myName);
console.log("Mbank name =>", getMbankName("Amanov", "Akylbek"));

console.log("Mbank name =>", getMbankName("Asanov"));

// 2. function expression

const getDemirName = (surname, name) => {
  // const getDemirName = function (surname, name) {
  // Evg*** Kis***
  const surnamePart = surname?.slice(0, 3) ?? "";
  const namePart = name?.slice(0, 3) ?? "";
  return surnamePart + "*** " + namePart + "***";
};

console.log("Demir name => ", getDemirName("Kiselev", "Evgeniy"));
console.log("Demir name => ", getDemirName("Asanov", "Bektur"));
console.log("Demir name => ", getDemirName());

function makeGazpromPayment(fuelType, amount, bonusCard = null) {
  let literPrice = 0;

  switch (fuelType) {
    case "92":
      literPrice = 86;
      break;
    case "95":
      literPrice = 130;
      break;
    case "dt":
      literPrice = 99;
      break;
    case "gas":
      literPrice = 55;
      break;
  }

  const liters = (amount / literPrice).toFixed(2);

  let bonuses = 0;

  switch (bonusCard) {
    case "SILVER":
      bonuses = Math.round(Number(liters) * 0.5);
      break;
    case "GOLD":
      bonuses = Math.round(Number(liters) * 0.75);
      break;
    case "PLATINUM":
      bonuses = Math.round(Number(liters) * 1);
      break;
  }


  return {
    fuelType,
    literPrice,
    liters: Number(liters),
    amount,
    bonuses,
    date: new Date().toLocaleString("ru-RU"),
  };
}
