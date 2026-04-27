function scrollToBooking() {
  document.getElementById("booking").scrollIntoView({
    behavior: "smooth"
  });
}function scrollToBooking() {
  document.getElementById("booking").scrollIntoView({
    behavior: "smooth"
  });
}

function selectRoom(room) {
  document.getElementById("roomType").value = room;
  scrollToBooking();
}

function sendToWhatsApp(event) {
  event.preventDefault();

  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let checkin = document.getElementById("checkin").value;
  let checkout = document.getElementById("checkout").value;
  let roomType = document.getElementById("roomType").value;

  let phoneNumber = "2348012345678"; // Replace with hotel WhatsApp number

  let message = `Hello, I want to book a room at Eastern Hills Hotel.%0A
Name: ${name}%0A
Email: ${email}%0A
Check-in: ${checkin}%0A
Check-out: ${checkout}%0A
Room Type: ${roomType}`;

  let url = `https://wa.me/${phoneNumber}?text=${message}`;

  window.open(url, "_blank");
}