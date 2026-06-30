/* ==========================================
   MOBILE MENU
========================================== */

const menuBtn = document.querySelector(".menu");
const nav = document.querySelector("nav");

if (menuBtn) {

    menuBtn.addEventListener("click", () => {

        nav.classList.toggle("show");

        const icon = menuBtn.querySelector("i");

        if (nav.classList.contains("show")) {

            icon.classList.remove("fa-bars");
            icon.classList.add("fa-xmark");

        } else {

            icon.classList.remove("fa-xmark");
            icon.classList.add("fa-bars");

        }

    });

}

/* ==========================================
   STICKY NAVBAR
========================================== */

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 40) {

        header.style.padding = "10px 0";
        header.style.boxShadow = "0 10px 30px rgba(0,0,0,.12)";
        header.style.background = "rgba(255,255,255,.92)";

    } else {

        header.style.padding = "18px 0";
        header.style.boxShadow = "0 2px 15px rgba(0,0,0,.06)";
        header.style.background = "rgba(255,255,255,.75)";

    }

});

/* ==========================================
   COUNTER ANIMATION
========================================== */

const counters = document.querySelectorAll(".counter h2");

let counterStarted = false;

function startCounter() {

    counters.forEach(counter => {

        const target = +counter.dataset.target;

        let current = 0;

        const increment = target / 150;

        function update() {

            current += increment;

            if (current < target) {

                counter.innerText = Math.floor(current);

                requestAnimationFrame(update);

            } else {

                counter.innerText = target + "+";

            }

        }

        update();

    });

}

window.addEventListener("scroll", () => {

    const section = document.querySelector(".counter-section");

    if (!section) return;

    if (!counterStarted &&
        window.scrollY > section.offsetTop - 500) {

        counterStarted = true;

        startCounter();

    }

});

/* ==========================================
   FAQ
========================================== */

const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach(item => {

    item.addEventListener("click", () => {

        item.classList.toggle("active");

    });

});

/* ==========================================
   TESTIMONIAL SLIDER
========================================== */

const slider = document.querySelector(".testimonial-slider");

if (slider) {

    let scrollAmount = 0;

    setInterval(() => {

        scrollAmount += 390;

        if (scrollAmount >= slider.scrollWidth - slider.clientWidth) {

            scrollAmount = 0;

        }

        slider.scrollTo({

            left: scrollAmount,

            behavior: "smooth"

        });

    }, 3500);

}

/* ==========================================
   SCROLL REVEAL
========================================== */

const reveals = document.querySelectorAll(

    ".info-card,.service-card,.counter,.timeline-item,.testimonial,.contact-card"

);

function reveal() {

    reveals.forEach(card => {

        const top = card.getBoundingClientRect().top;

        const windowHeight = window.innerHeight;

        if (top < windowHeight - 80) {

            card.classList.add("visible");

        }

    });

}

window.addEventListener("scroll", reveal);

reveal();

/* ==========================================
   BACK TO TOP
========================================== */

const topBtn = document.querySelector(".top-btn");

if (topBtn) {

    topBtn.addEventListener("click", () => {

        window.scrollTo({

            top: 0,

            behavior: "smooth"

        });

    });

}

/* ==========================================
   ACTIVE MENU
========================================== */

const sections = document.querySelectorAll("section");
const links = document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        if (window.pageYOffset >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    links.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});

/* ==========================================
   BUTTON RIPPLE EFFECT
========================================== */

const buttons = document.querySelectorAll(

    ".primary-btn,.book-btn,.secondary-btn"

);

buttons.forEach(button => {

    button.addEventListener("click", function (e) {

        const ripple = document.createElement("span");

        const rect = this.getBoundingClientRect();

        ripple.style.left = e.clientX - rect.left + "px";
        ripple.style.top = e.clientY - rect.top + "px";

        ripple.classList.add("ripple");

        this.appendChild(ripple);

        setTimeout(() => {

            ripple.remove();

        }, 600);

    });

});

/* ==========================================
   FLOATING SHAPES
========================================== */

const shapes = document.querySelectorAll(".bg-shape");

window.addEventListener("mousemove", (e) => {

    const x = e.clientX / window.innerWidth;
    const y = e.clientY / window.innerHeight;

    shapes.forEach((shape, index) => {

        const move = (index + 1) * 25;

        shape.style.transform =
            `translate(${x * move}px,${y * move}px)`;

    });

});

/* ==========================================
   PRELOADER (OPTIONAL)
========================================== */

window.addEventListener("load", () => {

    document.body.classList.add("loaded");

});

console.log("Premium Medical UI Loaded Successfully");



/* =========================
   OPEN MODAL
========================= */

const modal = document.getElementById("appointmentModal");
const bookBtns = document.querySelectorAll(".book-btn, .primary-btn");

bookBtns.forEach(btn => {

    btn.addEventListener("click", () => {
        modal.style.display = "flex";
    });

});

/* CLOSE MODAL */

document.getElementById("closeModal").onclick = () => {
    modal.style.display = "none";
};

/* =========================
   TOAST MESSAGE
========================= */

const toast = document.getElementById("toast");
const confirmBtn = document.getElementById("confirmBtn");

confirmBtn.addEventListener("click", () => {

    toast.classList.add("show");

    modal.style.display = "none";

    setTimeout(() => {
        toast.classList.remove("show");
    }, 3000);

});

/* =========================
   BACK TO TOP
========================= */

const topBtns = document.querySelector(".top-btn");

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {
        topBtns.style.display = "block";
    } else {
        topBtns.style.display = "none";
    }

});

topBtns.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
});