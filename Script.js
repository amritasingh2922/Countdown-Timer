
let daysItem = document.querySelector("#days");
let hoursItem = document.querySelector("#hours");
let minsItem = document.querySelector("#mins");
let secsItem = document.querySelector("#secs");

let countDown = () => {
    let futureDate = new Date("1 Jan 2026");
    let currentDate = new Date();
    let myDate = futureDate - currentDate;
    //console.log(myDate);

    let days = Math.floor(myDate / 1000 / 60 / 60 / 24);
    let hours = Math.floor(myDate / 1000 / 60 / 60) % 24;
    let mins = Math.floor(myDate / 1000 / 60) % 60;
    let secs = Math.floor(myDate / 1000) % 60;

    daysItem.innerHTML = days;
    hoursItem.innerHTML = hours;
    minsItem.innerHTML = mins;
    secsItem.innerHTML = secs;
}

countDown()

setInterval(countDown, 1000)