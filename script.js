var Ctime = document.querySelector('#Ctime');
var cDate = document.querySelector('#cDate');
var cDay = document.querySelector('#cDay');

cDate.innerHTML = ``;
cDay.innerHTML = ``;


setInterval(() => {
    let hr, min, sec, status;
    let time = new Date();
    hr = time.getHours();
    status = hr >= 12 ? 'PM' : 'AM';
    hr = hr % 12;
    min = time.getMinutes();
    sec = time.getSeconds();
    Ctime.innerHTML = `${hr < 10 ? '0' + hr : hr} : ${min < 10 ? '0' + min : min} : ${sec < 10 ? '0' + sec : sec} ${status}`;
}, 1000);

let date = new Date();
cDate.innerHTML = `${date.getDate()} / ${date.getMonth() + 1} / ${date.getFullYear()}`;

let day = date.getDay();
cDay.innerHTML = day == 0 ? 'Sunday' : day == 1 ? 'Monday' : day == 2 ? 'Tuesday' : day == 3 ? 'Wednesday' : day == 4 ? 'Thursday' : day == 5 ? 'Friday' : 'Saturday';