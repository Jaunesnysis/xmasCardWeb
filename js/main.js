//==========SHOW MENU=========//
const navMenu = document.getElementById("nav-menu"),
  navToggle = document.getElementById("nav-toggle"),
  navClose = document.getElementById("nav-close");

//Menu show//
if (navToggle) {
  navToggle.addEventListener("click", () => {
    navMenu.classList.add("show-menu");
  });
}
//Menu hidden//
if (navClose) {
  navClose.addEventListener("click", () => {
    navMenu.classList.remove("show-menu");
  });
}

//==========REMOVE MENU MOBILE=========//
const navLink = document.querySelectorAll(".nav__link");

const linkAction = () => {
  const navMenu = document.getElementById("nav-menu");
  navMenu.classList.remove("show-menu");
};
navLink.forEach((n) => n.addEventListener("click", linkAction));

//==========Day COUNTER=========//
const titleData = document.getElementById("title-data"),
  numberData = document.getElementById("number-data"),
  textData = document.getElementById("text-data"),
  msgChristmas = document.getElementById("msg-christmas");

const christmasCountdown = () => {
  let now = new Date(); //todays date
  currentMonth = now.getMonth() + 1; //get the curretn month
  currentDay = now.getDate(); //get the current day

  //calculate the year the next Christmas will be
  let nextChristmasYear = now.getFullYear();
  if (currentMonth == 12 && currentDay > 25) {
    nextChristmasYear += 1;
  }

  let nextChristmasDate = `Dec 25, ${nextChristmasYear} 00:00:00`,
    christmasDay = new Date(nextChristmasDate),
    timeLeft = christmasDay - now;

  let days = 0,
    hours = 0,
    minutes = 0,
    seconds = 0;
  //dont calculate the time left if it is  xmas day
  if (currentMonth != 12 || (currentMonth == 12 && currentDay != 25)) {
    days = Math.floor(timeLeft / 1000 / 60 / 60 / 24);
    hours = Math.floor(timeLeft / 1000 / 60 / 60) % 24;
    minutes = Math.floor(timeLeft / 1000 / 60) % 60;
    Math.floor(timeLeft / 1000) % 60;
  }
  //show missing days
  numberData.innerHTML = days < 10 ? `0${days}` : days;
  textData.innerHTML = "Days";
  //show missing hours
  if (currentDay == 24) {
    numberData.innerHTML = hours < 10 ? `0${hours}` : hours;
    textData.innerHTML = `Hours`;
  }
  //missing minutes
  if (currentDay == 24 && hours == 0) {
    numberData.innerHTML = hours < 10 ? `0${minutes}` : minutes;
    textData.innerHTML = `Minutes`;
  }
  //missing seconds
  if (currentDay == 24 && hours == 0 && minutes == 0) {
    numberData.innerHTML = hours < 10 ? `0${seconds}` : seconds;
    textData.innerHTML = `Seconds`;
  }
  //show message on Chrsitmas day
  if (currentMonth == 12 && currentDay == 25) {
    titleData.style.display = "none";
    msgChristmas.style.display = "block";
    msgChristmas.innerHTML = "Today is Dec 25, Merry Christmas";
  }
  //show remaining days and remove   Chrsitmas msg
  if (currentMonth == 12 && currentDay == 26) {
    titleData.style.display = "block";
    msgChristmas.style.display = "none";
  }
};

setInterval(christmasCountdown, 1000);
