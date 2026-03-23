const timeElements = document.querySelectorAll("span");

let countdownDate = "";
let countdownValue = Date;
let countdownActive;

const second = 1000,
  minute = second * 60,
  hour = minute * 60,
  day = hour * 24;

function updateDOM() {
  countdownActive = setInterval(() => {
    const now = new Date().getTime();
    const distance = countdownValue - now;
    const days = Math.floor(distance / day);
    const hours = Math.floor((distance % day) / hour);
    const minutes = Math.floor((distance % hour) / minute);
    const seconds = Math.floor((distance % minute) / second);

    timeElements[0].textContent = `${days < 10 ? `0${days}` : days}`;
    timeElements[1].textContent = `${hours < 10 ? `0${hours - 2}` : hours - 2}`;
    timeElements[2].textContent = `${minutes < 10 ? `0${minutes}` : minutes}`;
    timeElements[3].textContent = `${seconds < 10 ? `0${seconds}` : seconds}`;
  }, second);
}

function updateCountdown() {
  countdownDate = "2026-05-01";
  countdownValue = new Date(countdownDate).getTime();
  updateDOM();
}

updateCountdown();
