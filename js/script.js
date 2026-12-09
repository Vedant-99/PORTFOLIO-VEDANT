// ===== 1. HERO TITLE: change the words every 2.5 seconds =====
const titles = ["FULL STACK<br>DEVELOPER", "WEB<br>DEVELOPER", "DSA PROBLEM<br>SOLVER"];
const heroTitle = document.getElementById("heroTitle");
let index = 0;

setInterval(function () {
  index = index + 1;
  if (index === titles.length) {
    index = 0;                          // go back to the first title
  }
  heroTitle.innerHTML = titles[index];

  // remove and add the class again so the CSS animation plays every time
  heroTitle.classList.remove("swap");
  void heroTitle.offsetWidth;
  heroTitle.classList.add("swap");
}, 2500);


// ===== 2. SHOW SECTIONS WHEN YOU SCROLL TO THEM =====
const revealBoxes = document.querySelectorAll(".reveal");

function showSections() {
  revealBoxes.forEach(function (box) {
    const top = box.getBoundingClientRect().top;   // distance from top of screen
    if (top < window.innerHeight - 80) {
      box.classList.add("show");
    }
  });
}


// ===== 3. SKILLS STRIP: copy the list so the loop never ends =====
const track = document.querySelector(".track");
track.innerHTML = track.innerHTML + track.innerHTML;


// ===== 4. NAVBAR: highlight the menu link of the section you are on =====
const menuLinks = document.querySelectorAll(".nav-links a");

function highlightMenu() {
  const scrollPosition = window.scrollY + 150;

  menuLinks.forEach(function (link) {
    const section = document.querySelector(link.getAttribute("href"));
    const start = section.offsetTop;
    const end = start + section.offsetHeight;

    if (scrollPosition >= start && scrollPosition < end) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });
}


// ===== 5. ACHIEVEMENT NUMBERS: count up from 0 =====
const numbers = document.querySelectorAll("[data-target]");
const achievements = document.getElementById("achievements");
let countingStarted = false;

function countUp(element) {
  const target = Number(element.dataset.target);   // data-target="300"
  const suffix = element.dataset.suffix;           // data-suffix="+"
  const step = target / 60;
  let current = 0;

  const timer = setInterval(function () {
    current = current + step;

    if (current >= target) {
      clearInterval(timer);
      element.textContent = target + suffix;
    } else if (Number.isInteger(target)) {
      element.textContent = Math.floor(current);
    } else {
      element.textContent = current.toFixed(1);    // for 8.4
    }
  }, 25);
}

function startCounting() {
  if (countingStarted) {
    return;                                        // only run one time
  }
  if (achievements.getBoundingClientRect().top < window.innerHeight - 150) {
    countingStarted = true;
    numbers.forEach(countUp);
  }
}


// ===== 6. RUN THE SCROLL FUNCTIONS =====
window.addEventListener("scroll", function () {
  showSections();
  highlightMenu();
  startCounting();
});

// run once at the start too
showSections();
highlightMenu();
startCounting();


// ===== 7. MOBILE MENU =====
const navLinks = document.getElementById("navLinks");
const menuBtn = document.getElementById("menuBtn");

menuBtn.addEventListener("click", function () {
  navLinks.classList.toggle("open");               // show / hide the menu
});

navLinks.addEventListener("click", function () {
  navLinks.classList.remove("open");               // close menu after clicking a link
});


// ===== 8. CONTACT FORM =====
const MY_EMAIL = "v.agarwal0309@gmail.com";

const form = document.getElementById("contactForm");
const firstName = document.getElementById("fname");
const lastName = document.getElementById("lname");
const email = document.getElementById("email");
const message = document.getElementById("message");
const formNote = document.getElementById("formNote");

// when you click Send: open the email app with the message ready
form.addEventListener("submit", function (event) {
  event.preventDefault();                          // stop the page from reloading

  const fullName = (firstName.value + " " + lastName.value).trim();
  const subject = "Portfolio message from " + fullName;
  const body = message.value + "\n\nFrom: " + fullName + " (" + email.value + ")";

  window.location.href =
    "mailto:" + MY_EMAIL +
    "?subject=" + encodeURIComponent(subject) +
    "&body=" + encodeURIComponent(body);

  formNote.textContent = "Opening your email app...";
});


// ===== 9. LINKS THAT ARE NOT READY YET (href="#") =====
document.querySelectorAll('a[href="#"]').forEach(function (link) {
  link.addEventListener("click", function (event) {
    event.preventDefault();
    alert("This link is not added yet. Add it in index.html.");
  });
});