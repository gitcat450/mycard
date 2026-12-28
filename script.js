const shareBtn = document.getElementById('shareBtn');
const toast = document.getElementById('toastNotification');
const card = document.getElementById('card');


shareBtn.addEventListener('click', () => {
    navigator.clipboard.writeText(window.location.href).then(() => {
        toast.classList.add('show');
        setTimeout(() => { toast.classList.remove('show'); }, 2500);
    });
});


const typewriterElement = document.getElementById('typewriter');
const textsArray = [
    "↓↓↓",
    "пишу на языках html, css, java и Lua.",
];

let arrayIndex = 0; 
let charIndex = 0; 
let isDeleting = false; 
let typingSpeed = 100;

function typeWriterEffect() {
    const currentText = textsArray[arrayIndex];
    if (isDeleting) {
        typewriterElement.textContent = currentText.substring(0, charIndex - 1);
        charIndex--; 
        typingSpeed = 40;
    } else {
        typewriterElement.textContent = currentText.substring(0, charIndex + 1);
        charIndex++; 
        typingSpeed = 90;
    }

    if (!isDeleting && charIndex === currentText.length) {
        typingSpeed = currentText === "↓↓↓" ? 5000 : 2500; 
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        arrayIndex = (arrayIndex + 1) % textsArray.length;
        typingSpeed = 400;
    }
    setTimeout(typeWriterEffect, typingSpeed);
}
document.addEventListener("DOMContentLoaded", () => { typeWriterEffect(); });


const snow = document.createElement('canvas');
snow.className = 'snow';
document.body.appendChild(snow);
const snowCtx = snow.getContext('2d');

let flakes = [];
let snowW = 0, snowH = 0;
let snowLast = performance.now();

function makeFlake(fromTop) {
    const r = 1 + Math.random() * 2.6;
    return {
        x: Math.random() * snowW,
        y: fromTop ? -10 : Math.random() * snowH,
        r,
        speed: 18 + r * 14,                  
        phase: Math.random() * Math.PI * 2,  
        alpha: 0.45 + Math.random() * 0.45
    };
}

function resizeSnow() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    snowW = window.innerWidth;
    snowH = window.innerHeight;
    snow.width = snowW * dpr;
    snow.height = snowH * dpr;
    snowCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const count = Math.min(160, Math.round(snowW * snowH / 6000));
    while (flakes.length < count) flakes.push(makeFlake(false));
    flakes.length = count;
}

function drawSnow(now) {
    const dt = Math.max(0, Math.min(0.05, (now - snowLast) / 1000));
    snowLast = now;
    snowCtx.clearRect(0, 0, snowW, snowH);
    snowCtx.fillStyle = '#ffffff';

    flakes.forEach((f, i) => {
        f.y += f.speed * dt;
        f.x += Math.sin(now / 1400 + f.phase) * 14 * dt;
        if (f.y > snowH + 10 || f.x < -10 || f.x > snowW + 10) flakes[i] = makeFlake(true);
        snowCtx.globalAlpha = f.alpha;
        snowCtx.beginPath();
        snowCtx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        snowCtx.fill();
    });
    requestAnimationFrame(drawSnow);
}

resizeSnow();
window.addEventListener('resize', resizeSnow);
requestAnimationFrame(drawSnow);