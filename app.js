const hours = document.querySelector(".hours");
const minutes = document.querySelector(".minutes");
const seconds = document.querySelector(".seconds");

setInterval(() => {
    const date = new Date();

    let newHours = date.getHours();
    let newMinutes = date.getMinutes();
    let newSeconds = date.getSeconds();

    if (newHours < 10) {
        newHours = `0${newHours}`;
    }

    if (newMinutes < 10) {
        newMinutes = `0${newMinutes}`;
    }

    if (newSeconds < 10) {
        newSeconds = `0${newSeconds}`;
    }

    hours.innerHTML = `${newHours}:`;
    minutes.innerHTML = `${newMinutes}:`;
    seconds.innerHTML = `${newSeconds}`;

}, 1000);