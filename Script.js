// LOGIN
function login() {
  let user = document.getElementById("username").value;
  let pass = document.getElementById("password").value;

  if (user && pass) {
    window.location.href = "home.html";
  } else {
    alert("Enter username & password");
  }
}

function signup() {
  alert("Signup successful!");
}

// GO TO BOOKING
function goToBooking() {
  let movie = document.getElementById("movie").value;
  let time = document.getElementById("time").value;

  localStorage.setItem("movie", movie);
  localStorage.setItem("time", time);

  window.location.href = "booking.html";
}

// LOAD BOOKING PAGE
window.onload = function () {
  if (document.getElementById("details")) {
    let movie = localStorage.getItem("movie");
    let time = localStorage.getItem("time");

    document.getElementById("details").innerText =
      movie + " | " + time;

    generateSeats();
  }

  if (document.getElementById("ticketDetails")) {
    let movie = localStorage.getItem("movie");
    let time = localStorage.getItem("time");
    let total = localStorage.getItem("total");

    document.getElementById("ticketDetails").innerText =
      `Movie: ${movie} | Time: ${time} | Paid: ₹${total}`;
  }
};

// SEATS
let total = 0;

function generateSeats() {
  let container = document.getElementById("seats");

  for (let i = 0; i < 30; i++) {
    let seat = document.createElement("div");
    seat.classList.add("seat");

    seat.onclick = function () {
      if (!seat.classList.contains("booked")) {
        seat.classList.toggle("selected");

        total += seat.classList.contains("selected") ? 150 : -150;
        document.getElementById("total").innerText = "Total: ₹" + total;
      }
    };

    container.appendChild(seat);
  }
}

// PAYMENT
function openPayment() {
  if (total === 0) {
    alert("Select seats first!");
    return;
  }

  document.getElementById("payment").style.display = "block";
}

function showCard() {
  document.getElementById("card").style.display = "block";
  document.getElementById("upi").style.display = "none";
}

function showUPI() {
  document.getElementById("card").style.display = "none";
  document.getElementById("upi").style.display = "block";
}

function pay() {
  localStorage.setItem("total", total);
  window.location.href = "ticket.html";
}

// NAVIGATION
function bookAgain() {
  window.location.href = "home.html";
}

function logout() {
  window.location.href = "index.html";
}