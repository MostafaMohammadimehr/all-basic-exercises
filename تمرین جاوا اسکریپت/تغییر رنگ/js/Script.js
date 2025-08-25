const text = document.getElementById("text");
const yellow = document.getElementById("yellow");
const yellow_green = document.getElementById("yellow_green");
const purple = document.getElementById("purple");
const blue_green = document.getElementById("blue_green");
const blue = document.getElementById("blue");
const violet = document.getElementById("violet");
const reset = document.getElementById("reset");const body = document.getElementById("body");
function fyellow() {
text.classList.add("yellow");
body.classList.add("blueviolet");
text.classList.remove("yellowgreen");
body.classList.remove("green");
text.classList.remove("purple");
body.classList.remove("orange");
text.classList.remove("blue_green");
body.classList.remove("violet");
text.classList.remove("blue");
body.classList.remove("red");
text.classList.remove("violet");
body.classList.remove("yellow");
}
function fyellow_green() {
text.classList.remove("yellow");
body.classList.remove("blueviolet");
text.classList.add("yellowgreen");
body.classList.add("green");
text.classList.remove("purple");
body.classList.remove("orange");
text.classList.remove("bluegreen");
body.classList.remove("violet");
text.classList.remove("blue");
body.classList.remove("red");
text.classList.remove("violet");
body.classList.remove("yellow");
}
function fpurple() {
text.classList.remove("yellow");
body.classList.remove("blueviolet");
text.classList.remove("yellowgreen");
body.classList.remove("green");
text.classList.add("purple");
body.classList.add("orange");
text.classList.remove("bluegreen");
body.classList.remove("violet");
text.classList.remove("blue");
body.classList.remove("red");
text.classList.remove("violet");
body.classList.remove("yellow");
}
function fblue_green() {
text.classList.remove("yellow");
body.classList.remove("blueviolet");
text.classList.remove("yellowgreen");
body.classList.remove("green");
text.classList.remove("purple");
body.classList.remove("orange");
text.classList.add("bluegreen");
body.classList.add("violet");
text.classList.remove("blue");
body.classList.remove("red");
text.classList.remove("violet");
body.classList.remove("yellow");
}
function fblue() {
text.classList.remove("yellow");
body.classList.remove("blueviolet");
text.classList.remove("yellowgreen");
body.classList.remove("green");
text.classList.remove("purple");
body.classList.remove("orange");
text.classList.remove("bluegreen");
body.classList.remove("violet");
text.classList.add("blue");
body.classList.add("red");
text.classList.remove("violet");
body.classList.remove("yellow");
}
function fviolet() {
text.classList.remove("yellow");
body.classList.remove("blueviolet");
text.classList.remove("yellowgreen");
body.classList.remove("green");
text.classList.remove("purple");
body.classList.remove("orange");
text.classList.remove("bluegreen");
body.classList.remove("violet");
text.classList.remove("blue");
body.classList.remove("red");
text.classList.add("violet");
body.classList.add("yellow");
}
function freset() {
text.classList.remove("yellow");
body.classList.remove("blueviolet");
text.classList.remove("yellowgreen");
body.classList.remove("green");
text.classList.remove("purple");
body.classList.remove("orange");
text.classList.remove("bluegreen");
body.classList.remove("violet");
text.classList.remove("blue");
body.classList.remove("red");
text.classList.remove("violet");
body.classList.remove("yellow");
}

