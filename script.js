// ===============================
// Simple Cyber Report to Telegram
// ===============================

const form = document.getElementById("reportForm");
const formBox = document.getElementById("formBox");
const successBox = document.getElementById("successBox");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  // Get values
  const name = document.getElementById("name").value.trim() || "Anonymous";
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const status = document.getElementById("status").value;
  const gender = document.getElementById("gender").value;
  const age = document.getElementById("age").value;
  const description = document.getElementById("description").value.trim();

  // Validation
  if (!email || !phone || !status || !gender || !age || !description) {
    alert("Please fill all required fields");
    return;
  }

  // Telegram data
  const botToken = "8435692248:AAF1vYYU_5L48OwUz73gr5phicGIrBIhdCA";
  const chatId = "8578454998";

  const message = `
🚨 New Cyber Report 🚨

👤 Name: ${name}
📧 Email: ${email}
📱 Phone: ${phone}
⚠️ Issue: ${status}
🧑 Gender: ${gender}
🎂 Age: ${age}

📝 Description:
${description}
  `;

  // Send to Telegram
  fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: chatId,
      text: message
    })
  })
    .then(res => res.json())
    .then(data => {
      if (data.ok) {
        formBox.style.display = "none";
        successBox.style.display = "block";
      } else {
        alert("Telegram error");
      }
    })
    .catch(() => {
      alert("Connection error");
    });
});
