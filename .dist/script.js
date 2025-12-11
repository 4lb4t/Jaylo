// ===== Mobile Menu Toggle =====
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("show");
});


// ===== Contact Form Validation =====
const form = document.getElementById("contactForm");
const statusMsg = document.getElementById("formStatus");

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const msg = document.getElementById("message").value.trim();

    if (name === "" || email === "" || msg === "") {
        statusMsg.style.color = "red";
        statusMsg.textContent = "Please fill out all fields.";
        return;
    }

    statusMsg.style.color = "green";
    statusMsg.textContent = "Message sent successfully! (Sample validation only)";
    form.reset();
});

// ===== SCROLL REVEAL (fixed version) =====
const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("active");
            revealObserver.unobserve(entry.target); // prevents glitch & re-trigger
        }
    });
}, { threshold: 0.15 });

revealElements.forEach(el => revealObserver.observe(el));
