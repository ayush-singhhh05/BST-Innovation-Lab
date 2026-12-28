// Menu
var menu = document.querySelector(".menu-btn");
var nav = document.querySelector(".nav-links");
var links = document.querySelectorAll(".nav-links a");

menu.onclick = function () {
    nav.classList.toggle("show");

    if (nav.classList.contains("show")) {
        menu.setAttribute("aria-expanded", "true");
    } else {
        menu.setAttribute("aria-expanded", "false");
    }
};

function closeMenu() {
    nav.classList.remove("show");
    menu.setAttribute("aria-expanded", "false");
}

for (var i = 0; i < links.length; i++) {
    links[i].onclick = closeMenu;
}


// FAQ
var faq = document.querySelectorAll(".faq-item");
var btn = document.querySelectorAll(".faq-item button");
var sign = document.querySelectorAll(".faq-item span");

function showAnswer(n) {

    var open = faq[n].classList.contains("active");

    for (var i = 0; i < faq.length; i++) {
        faq[i].classList.remove("active");
        btn[i].setAttribute("aria-expanded", "false");
        sign[i].innerHTML = "+";
    }

    if (open == false) {
        faq[n].classList.add("active");
        btn[n].setAttribute("aria-expanded", "true");
        sign[n].innerHTML = "−";
    }
}

btn[0].onclick = function () {
    showAnswer(0);
};

btn[1].onclick = function () {
    showAnswer(1);
};

btn[2].onclick = function () {
    showAnswer(2);
};


// Number counter
var stats = document.querySelector(".stats");
var numbers = document.querySelectorAll(".number");
var started = false;

function countNumber(num) {

    var count = 0;
    var target = Number(num.getAttribute("data-target"));

    var timer = setInterval(function () {

        count++;
        num.innerHTML = count;

        if (count >= target) {
            clearInterval(timer);
        }

    }, 220);
}


// Check scroll
function checkScroll() {

    var position = stats.getBoundingClientRect();

    if (started == false && position.top < window.innerHeight
        && position.bottom > 0) {

        started = true;

        for (var i = 0; i < numbers.length; i++) {
            countNumber(numbers[i]);
        }
    }
}

window.addEventListener("scroll", checkScroll);

checkScroll();