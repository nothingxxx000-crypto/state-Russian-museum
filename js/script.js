"use strict";


const form = document.getElementById("form");
const nameField = document.getElementById("name");

// رسالة شكر تطلع للمسنخدم بعد ما يرسل النموذج
function thanks() {
  alert("Thank you, " + nameField.value + "! We received your request.");
}

//يشتغل فقط اذا المستخدم ملأ الفورم بشكل مضبوط
form.addEventListener("submit", thanks);
