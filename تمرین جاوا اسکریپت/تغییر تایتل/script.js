// متغیر ها
const btn = document.getElementById("btn");
const btnr = document.getElementById("btnr");
const title = document.getElementById("title");
const textin = document.getElementById("textin");
const textinv = document.getElementById("textin").value;

//فانکشن ها
// غیر فعال کردن دکمه در ابتدا
btn.disabled = true;

function setTitle() {
  title.innerText = textin.value;
}

function resetTitle() {
  title.innerText = "Practice";
  textin.value = "";
}
function incheck() {
  const isPersian = /[\u0600-\u06FF]/.test(textin.value);
  if (isPersian) {
    textin.style.fontFamily = "koodak";
    textin.setAttribute("dir", "rtl");
  } else {
    textin.style.fontFamily = "vijaya";
    textin.setAttribute("dir", "ltr");
  }
}

function eventEnter(event) {
  if (event.key === "Enter") {
    setTitle();
  }
}

function btnact() {
  btn.disabled = textin.value.trim() === "";
}

// لیسنر ها
btn.addEventListener("click", setTitle);
textin.addEventListener("input", btnact);
textin.addEventListener("input", incheck);
btnr.addEventListener("click", resetTitle);
textin.addEventListener("keydown", eventEnter);
