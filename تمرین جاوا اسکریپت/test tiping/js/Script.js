// تعریف متغیرها
const theTimer = document.getElementById("timer");
const testArea = document.getElementById("textp");
const originText = document.getElementById("origintext").innerHTML;
const colorcheck = document.getElementById("textp");
const reSet = document.getElementById("reset");
var timer = [0,0,0,0];
var timerRunning = false;
var interval;
// اضافه کردن صفر
function leadingZero(time){return(time<=9)?"0"+time:time;}
// اجرای تایمر
function runTimer(){
    let currentTime = leadingZero(timer[2])+" : "+leadingZero(timer[1])+" : "+leadingZero(timer[0]);
    theTimer.innerHTML = currentTime;
    timer[3]++;
    timer[0] = Math.floor((timer[3]/100)/60); // دقیقه
    timer[1] = Math.floor(timer[3]/100)-(timer[0]*60); // ثانیه
    timer[2] = Math.floor(timer[3]-(timer[1]*100)-(timer[0]*6000)); // صدم ثانیه
}
// بررسی متن
function spellCheck(){
    let entered = testArea.value;
    let originTextMatch = originText.substring(0,entered.length);
    colorcheck.classList.remove("red","yellow","green"); // پاک کردن رنگ قبلی

    if(entered.trim() === originText.trim()){
        colorcheck.classList.add("green");
        clearInterval(interval);
    }else if(entered === originTextMatch){
        colorcheck.classList.add("yellow");
    }else{
        colorcheck.classList.add("red");
    }
}
// ریست
function resetTimer(){
    clearInterval(interval);
    interval = null;
    timer = [0,0,0,0];
    timerRunning = false;
    testArea.value = "";
    theTimer.innerHTML = "00 : 00 : 00";
    colorcheck.classList.remove("red","yellow","green");
}
// شروع تایمر
function Start(){
    if(testArea.value.length === 0 && !timerRunning){
        timerRunning = true;
        interval = setInterval(runTimer,10);
    }
}
// رویدادها
testArea.addEventListener("keypress", Start);
testArea.addEventListener("keyup", spellCheck);
reSet.addEventListener("click", resetTimer);
