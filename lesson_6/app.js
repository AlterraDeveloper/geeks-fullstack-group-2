// document - DOM - Document Object Model

const passwordInput = document.getElementById("password");
const showPasswordBtn = document.querySelector("#show-pswd");
const passwordDifficulty = document.querySelector(".rate");
const indicators = document.querySelector(".indicators");

// passwordDifficulty.value = "Очень слабый";
// passwordDifficulty.style.color = "var(--lvl5)";
// passwordDifficulty.style.border = "2px solid var(--lvl5)";

function showPasswordClick() {
  if (showPasswordBtn.classList.contains("active")) {
    showPasswordBtn.classList.remove("active");
    // passwordInput.type = "password";
    passwordInput.setAttribute("type", "password");
  } else {
    showPasswordBtn.classList.add("active");
    // passwordInput.type = "text";
    passwordInput.setAttribute("type", "text");
  }
}

showPasswordBtn.onclick = showPasswordClick;

function passwordEntering() {
  const pswd = passwordInput.value;
  const pswdLevel = getPasswordLevel(pswd);
  passwordDifficulty.value = `Сложность: ${pswdLevel}`;
  const color = `var(--lvl${pswdLevel})`;
  passwordDifficulty.style.border = "2px solid " + color;
  passwordDifficulty.style.color = color;
  indicators.setAttribute("data-level", pswdLevel);
}

passwordInput.oninput = passwordEntering;

// Aa.0

function getPasswordLevel(password) {
  if (!password) {
    return 0;
  }

  let hasLength6 = password.length >= 6;
  if (!hasLength6) {
    return 1;
  }

  let hasLowers = false;
  let hasUppers = false;
  let hasDigits = false;
  let hasSymbols = false;

  // 12345678
  for (const char of password) {
    if (char >= "a" && char <= "z") {
      // if(char >= 97 && char <= 122){
      hasLowers = true;
    }

    if (char >= "A" && char <= "Z") {
      hasUppers = true;
    }

    if (char >= "0" && char <= "9") {
      hasDigits = true;
    }

    const specSymbols = [",", ".", "+", "-", "(", ")", "_", "[", "]"];
    if (specSymbols.includes(char)) {
      hasSymbols = true;
    }
  }

//   if (hasLowers) {
//     console.log("строчные:", "есть");
//   } else {
//     console.log("строчные:", "нет");
//   }

  console.log("строчные", hasLowers ? "есть" : "нет");
  console.log("заглавные", hasUppers ? "есть" : "нет");
  console.log("цифры", hasDigits ? "есть" : "нет");
  console.log("спец.символы", hasSymbols ? "есть" : "нет");

  return hasLength6 + hasLowers + hasUppers + hasDigits + hasSymbols;
}
