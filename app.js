const containsOnlyDigits = (str) => {
  const regExp = /^\d+$/;
  return regExp.test(str);
};

let _secondsLoggerInterval = null;
const startSecondsLogger = () => {
  if (_secondsLoggerInterval !== null) {
    console.log("Лог уже запущен");
    return;
  }
  _secondsLoggerInterval = setInterval(() => {
    console.log("Прошла секунда");
  }, 1000);
};

const count = () => {
  let i = 1;
  const interval = setInterval(() => {
    console.log(i);
    if (i >= 10) {
      clearInterval(interval);
      console.log("Счёт окончен");
    }
    i++;
  }, 1000);
};

const colorBox = document.getElementById("colorBox");
if (colorBox) {
  colorBox.addEventListener("click", () => {
    colorBox.classList.toggle("colored");
  });
}

const fetchJsonWithXHR = () => {
  const xhr = new XMLHttpRequest();
  xhr.open("GET", "data.json");
  xhr.responseType = "json";
  xhr.onload = function () {
    if (xhr.status >= 200 && xhr.status < 300) {
      console.log("Полученные данные (XHR):", xhr.response);
    } else {
      console.error("Ошибка запроса:", xhr.status);
    }
  };
  xhr.onerror = function () {
    console.error("Сетевой или CORS ошибка");
  };
  xhr.send();
};

const checkBtn = document.getElementById("checkDigitsBtn");
if (checkBtn) {
  checkBtn.addEventListener("click", () => {
    const val = document.getElementById("digitsInput").value;
    console.log(
      'Ввод: "' + val + '" => содержит только цифры?',
      containsOnlyDigits(val)
    );
  });
}
const startLoggerBtn = document.getElementById("startLoggerBtn");
if (startLoggerBtn)
  startLoggerBtn.addEventListener("click", startSecondsLogger);
const startCountBtn = document.getElementById("startCountBtn");
if (startCountBtn) startCountBtn.addEventListener("click", count);
const fetchBtn = document.getElementById("fetchBtn");
if (fetchBtn) fetchBtn.addEventListener("click", fetchJsonWithXHR);
