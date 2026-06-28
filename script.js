/* ===================================
   Luxury Scientific Calculator Pro
   Designed By UbaidUrRehman
=================================== */

const display = document.getElementById("display");
const history = document.getElementById("history");

/* ------------------------------
   Display Functions
------------------------------ */

function appendValue(value) {
    display.value += value;
}

function appendFunction(func) {
    display.value += func;
}

function clearDisplay() {
    display.value = "";
    history.innerText = "";
}

function deleteLast() {
    display.value = display.value.slice(0, -1);
}

/* ------------------------------
   Calculate
------------------------------ */

function calculate() {

    try {

        let expression = display.value;

        history.innerText = expression;

        const result = math.evaluate(expression);

        display.value = result;

    } catch (error) {

        display.value = "Error";

        setTimeout(() => {
            display.value = "";
        }, 1500);
    }
}

/* ------------------------------
   Keyboard Support
------------------------------ */

document.addEventListener("keydown", (e) => {

    const key = e.key;

    if (
        "0123456789+-*/().%^".includes(key)
    ) {
        appendValue(key);
    }

    if (key === "Enter") {
        calculate();
    }

    if (key === "Backspace") {
        deleteLast();
    }

    if (key === "Escape") {
        clearDisplay();
    }
});

/* ------------------------------
   Rain Effect Generator
------------------------------ */

const rainContainer = document.getElementById("rain");

function createRain() {

    rainContainer.innerHTML = "";

    for (let i = 0; i < 250; i++) {

        const drop = document.createElement("div");

        drop.classList.add("rain");

        drop.style.left = Math.random() * 100 + "%";

        drop.style.height =
            Math.random() * 80 + 40 + "px";

        drop.style.opacity =
            Math.random();

        drop.style.animationDuration =
            Math.random() * 1 + 0.5 + "s";

        drop.style.animationDelay =
            Math.random() * 5 + "s";

        rainContainer.appendChild(drop);
    }
}

createRain();

/* ------------------------------
   Auto Focus
------------------------------ */

window.onload = () => {
    display.focus();
};

/* ------------------------------
   Luxury Glow Effect
------------------------------ */

setInterval(() => {

    const calc =
        document.querySelector(
            ".calculator-container"
        );

    calc.style.boxShadow =
        `
        0 10px 40px rgba(0,0,0,.5),
        0 0 ${20 + Math.random() * 20}px
        rgba(0,255,255,.5)
        `;

}, 1200);

/* ------------------------------
   Button Sound Effect
------------------------------ */

const buttons =
    document.querySelectorAll("button");

buttons.forEach(btn => {

    btn.addEventListener("click", () => {

        btn.style.transform =
            "scale(0.92)";

        setTimeout(() => {

            btn.style.transform =
                "scale(1)";

        }, 100);

    });

});

/* ------------------------------
   Calculator Memory
------------------------------ */

let memory = 0;

function memoryAdd() {

    try {
        memory += Number(display.value);
    } catch {}
}

function memorySubtract() {

    try {
        memory -= Number(display.value);
    } catch {}
}

function memoryRecall() {
    display.value = memory;
}

function memoryClear() {
    memory = 0;
}

/* ------------------------------
   Scientific Shortcuts
------------------------------ */

function square() {

    try {

        const value =
            math.evaluate(display.value);

        display.value =
            value * value;

    } catch {
        display.value = "Error";
    }
}

function cube() {

    try {

        const value =
            math.evaluate(display.value);

        display.value =
            value * value * value;

    } catch {
        display.value = "Error";
    }
}

function reciprocal() {

    try {

        const value =
            math.evaluate(display.value);

        display.value =
            1 / value;

    } catch {
        display.value = "Error";
    }
}

/* ------------------------------
   Welcome Message
------------------------------ */

console.log(`
=====================================
Luxury Scientific Calculator Pro
Designed By UbaidUrRehman
=====================================
`);