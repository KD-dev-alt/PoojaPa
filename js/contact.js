document.getElementById("bookingForm").addEventListener("submit", function (e) {
  e.preventDefault();

  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let subject = document.getElementById("subject").value;
  let message = document.getElementById("message").value;

  let text = `🙏 New Pooja Inquiry

👤 Name: ${name}

📧 Email: ${email}

📌 Subject: ${subject}

📝 Message:
${message}`;

  let whatsappUrl = `https://wa.me/918141061002?text=${encodeURIComponent(text)}`;

  window.open(whatsappUrl, "_blank");
  this.reset();
});
