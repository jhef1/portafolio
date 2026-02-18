// Efecto máquina de escribir
const text = "jheferson blanco";
let index = 0;
const typingElement = document.querySelector(".typing");

function typeEffect() {
    if (index < text.length) {
        typingElement.textContent += text.charAt(index);
        index++;
        setTimeout(typeEffect, 100);
    }
}

typeEffect();

// Scroll reveal
const reveals = document.querySelectorAll(".reveal");

window.addEventListener("scroll", () => {
    reveals.forEach(el => {
        const windowHeight = window.innerHeight;
        const elementTop = el.getBoundingClientRect().top;

        if (elementTop < windowHeight - 100) {
            el.classList.add("active");
        }
    });
});

// Partículas
tsParticles.load("particles-js", {
    particles: {
        number: { value: 70 },
        size: { value: 2 },
        move: { speed: 3 },
        links: {
            enable: true,
            distance: 150,
            color: "#00c6ff",
            opacity: 0.3
        }
    }
});





