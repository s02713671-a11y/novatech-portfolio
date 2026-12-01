
/* =====================================================
   NOVATECH — MAIN JAVASCRIPT ENGINE
===================================================== */

const NOVATECH = {
    typingSpeed: 90,
    deletingSpeed: 50,
    pauseTime: 1200,
    words: [
        "WEBSITES",
        "SOFTWARE",
        "DIGITAL PRODUCTS",
        "NEW IDEAS"
    ]
};

/* ==================== TYPING ANIMATION ==================== */

function initTypingAnimation() {

    const element = document.getElementById("typing-text");

    if (!element) return;

    let wordIndex = 0;
    let charIndex = 0;
    let deleting = false;

    function animate() {

        const currentWord = NOVATECH.words[wordIndex];

        if (!deleting) {

            charIndex++;
            element.textContent = currentWord.substring(0, charIndex);

            if (charIndex === currentWord.length) {
                deleting = true;
                setTimeout(animate, NOVATECH.pauseTime);
                return;
            }

            setTimeout(animate, NOVATECH.typingSpeed);

        } else {

            charIndex--;
            element.textContent = currentWord.substring(0, charIndex);

            if (charIndex === 0) {
                deleting = false;
                wordIndex = (wordIndex + 1) % NOVATECH.words.length;
            }

            setTimeout(animate, NOVATECH.deletingSpeed);
        }
    }

    animate();
}

/* ==================== WEBSITE LOADER ==================== */

function initLoader() {

    const loader = document.getElementById("loader");

    if (!loader) return;

    window.addEventListener("load", function () {

        setTimeout(function () {
            loader.classList.add("loader-hidden");
        }, 500);

    });
}

/* ==================== INITIALIZE WEBSITE ==================== */

document.addEventListener("DOMContentLoaded", function () {

    console.log("NOVATECH SYSTEM ONLINE");

    initTypingAnimation();
    initLoader();

});
