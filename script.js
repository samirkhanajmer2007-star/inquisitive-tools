// ======================================
// INQUISITIVE TOOLS
// VERSION 2.0
// THINK. BUILD. QUESTION.
// ======================================

// ======================================
// 1. NAVIGATION
// ======================================

function scrollToTools() {

document.getElementById("tools").scrollIntoView({
    behavior: "smooth"
});

}

function openTool(tool) {

const workspace = document.getElementById("workspace");
const title = document.getElementById("workspace-title");
const content = document.getElementById("tool-content");

workspace.classList.remove("hidden");

const tools = {

    converter: {
        name: "UNIT CONVERTER",
        html: converterHTML
    },

    ohm: {
        name: "OHM'S LAW",
        html: ohmHTML
    },

    cgpa: {
        name: "CGPA CALCULATOR",
        html: cgpaHTML
    },

    scientific: {
        name: "SCIENTIFIC CALCULATOR",
        html: scientificHTML
    },

    formula: {
        name: "ENGINEERING FORMULAS",
        html: formulaHTML
    }

};

if (!tools[tool]) return;

title.textContent = tools[tool].name;

content.innerHTML = tools[tool].html();

workspace.scrollIntoView({
    behavior: "smooth",
    block: "start"
});

}

function closeTool() {

document.getElementById("workspace").classList.add("hidden");

}

// ======================================
// 2. UNIT CONVERTER
// ======================================

function converterHTML() {

return `

    <h3>Measurement Converter</h3>

    <div class="field">

        <label>Enter Value</label>

        <input
            type="number"
            id="unit-value"
            placeholder="Example: 100"
            step="any"
        >

    </div>


    <div class="field">

        <label>Conversion Category</label>

        <select id="unit-category" onchange="updateUnitOptions()">

            <option value="length">Length</option>
            <option value="mass">Mass</option>
            <option value="temperature">Temperature</option>

        </select>

    </div>


    <div class="field">

        <label>From</label>

        <select id="unit-from"></select>

    </div>


    <div class="field">

        <label>To</label>

        <select id="unit-to"></select>

    </div>


    <button class="action-btn" onclick="convertUnit()">
        CONVERT VALUE
    </button>

    <div id="unit-result" class="result-box"></div>

`;

}

const unitData = {

length: {
    m: 1,
    cm: 0.01,
    mm: 0.001,
    km: 1000,
    inch: 0.0254,
    feet: 0.3048
},

mass: {
    kg: 1,
    g: 0.001,
    mg: 0.000001,
    tonne: 1000
},

temperature: {
    C: "C",
    F: "F",
    K: "K"
}

};

function updateUnitOptions() {

const category = document.getElementById("unit-category").value;

const from = document.getElementById("unit-from");
const to = document.getElementById("unit-to");

const units = Object.keys(unitData[category]);

from.innerHTML = "";
to.innerHTML = "";

units.forEach((unit, index) => {

    from.add(new Option(unit, unit));
    to.add(new Option(unit, unit));

});

if (units.length > 1) {
    to.selectedIndex = 1;
}

}

function convertUnit() {

const value = Number(document.getElementById("unit-value").value);

const category = document.getElementById("unit-category").value;

const from = document.getElementById("unit-from").value;
const to = document.getElementById("unit-to").value;

const result = document.getElementById("unit-result");

if (document.getElementById("unit-value").value.trim() === "" || !Number.isFinite(value)) {

    result.textContent = "Please enter a valid value.";
    return;

}

let answer;

if (category === "temperature") {

    let celsius;

    if (from === "C") celsius = value;
    if (from === "F") celsius = (value - 32) * 5 / 9;
    if (from === "K") celsius = value - 273.15;

    if (to === "C") answer = celsius;
    if (to === "F") answer = celsius * 9 / 5 + 32;
    if (to === "K") answer = celsius + 273.15;

} else {

    answer = value * unitData[category][from] / unitData[category][to];

}

result.innerHTML =
    `<strong>RESULT</strong><br>
    ${value} ${from} = ${Number(answer.toPrecision(10))} ${to}`;

}

// ======================================
// 3. OHM'S LAW CALCULATOR
// ======================================

function ohmHTML() {

return `

    <h3>Electrical Calculation</h3>

    <div class="field">

        <label>Calculate</label>

        <select id="ohm-mode" onchange="updateOhmFields()">

            <option value="voltage">Voltage (V)</option>
            <option value="current">Current (I)</option>
            <option value="resistance">Resistance (R)</option>
            <option value="power">Power (P)</option>

        </select>

    </div>


    <div id="ohm-fields"></div>


    <button class="action-btn" onclick="calculateOhm()">
        CALCULATE
    </button>

    <div id="ohm-result" class="result-box"></div>

`;

}

function updateOhmFields() {

const mode = document.getElementById("ohm-mode").value;

const fields = {

    voltage: [
        ["current", "Current (Ampere)"],
        ["resistance", "Resistance (Ohm)"]
    ],

    current: [
        ["voltage", "Voltage (Volt)"],
        ["resistance", "Resistance (Ohm)"]
    ],

    resistance: [
        ["voltage", "Voltage (Volt)"],
        ["current", "Current (Ampere)"]
    ],

    power: [
        ["voltage", "Voltage (Volt)"],
        ["current", "Current (Ampere)"]
    ]

};

document.getElementById("ohm-fields").innerHTML =

    fields[mode].map(item => `

        <div class="field">

            <label>${item[1]}</label>

            <input
                type="number"
                id="ohm-${item[0]}"
                step="any"
                placeholder="Enter value"
            >

        </div>

    `).join("");

}

function calculateOhm() {

const mode = document.getElementById("ohm-mode").value;

const result = document.getElementById("ohm-result");

const get = id => {

    const element = document.getElementById("ohm-" + id);

    return element ? element.value.trim() : "";

};

let answer;
let unit;

if (mode === "voltage") {

    const I = Number(get("current"));
    const R = Number(get("resistance"));

    if (!get("current") || !get("resistance") ||
        !Number.isFinite(I) || !Number.isFinite(R) || I < 0 || R < 0) {

        result.textContent = "Enter valid non-negative values.";
        return;

    }

    answer = I * R;
    unit = "Volts";

}


else if (mode === "current") {

    const V = Number(get("voltage"));
    const R = Number(get("resistance"));

    if (!get("voltage") || !get("resistance") ||
        !Number.isFinite(V) || !Number.isFinite(R) || V < 0 || R <= 0) {

        result.textContent = "Enter valid values. Resistance must be greater than zero.";
        return;

    }

    answer = V / R;
    unit = "Ampere";

}


else if (mode === "resistance") {

    const V = Number(get("voltage"));
    const I = Number(get("current"));

    if (!get("voltage") || !get("current") ||
        !Number.isFinite(V) || !Number.isFinite(I) || V < 0 || I <= 0) {

        result.textContent = "Enter valid values. Current must be greater than zero.";
        return;

    }

    answer = V / I;
    unit = "Ohm";

}


else {

    const V = Number(get("voltage"));
    const I = Number(get("current"));

    if (!get("voltage") || !get("current") ||
        !Number.isFinite(V) || !Number.isFinite(I) || V < 0 || I < 0) {

        result.textContent = "Enter valid non-negative values.";
        return;

    }

    answer = V * I;
    unit = "Watts";

}


result.innerHTML =

    `<strong>CALCULATED RESULT</strong><br>
    ${Number(answer.toPrecision(10))} ${unit}`;

}

// ======================================
// 4. CGPA CALCULATOR
// ======================================

function cgpaHTML() {

return `

    <h3>Academic Performance</h3>

    <div class="field">

        <label>Enter Grade Points</label>

        <input
            type="text"
            id="cgpa-grades"
            placeholder="Example: 8, 9, 7, 8.5"
        >

    </div>

    <p style="color:#8995a8;font-size:11px;line-height:1.8;margin-bottom:20px;">
        Enter subject grade points separated by commas.
        Each grade point must be between 0 and 10.
    </p>

    <button class="action-btn" onclick="calculateCGPA()">
        CALCULATE CGPA
    </button>

    <div id="cgpa-result" class="result-box"></div>

`;

}

function calculateCGPA() {

const input = document.getElementById("cgpa-grades").value.trim();

const result = document.getElementById("cgpa-result");

if (!input) {

    result.textContent = "Please enter grade points.";
    return;

}

const grades = input.split(",").map(x => x.trim());

if (grades.some(x => x === "")) {

    result.textContent = "Please check your entries.";
    return;

}

const values = grades.map(Number);

if (values.some(x => !Number.isFinite(x) || x < 0 || x > 10)) {

    result.textContent = "Grade points must be between 0 and 10.";
    return;

}

const total = values.reduce((a, b) => a + b, 0);

const cgpa = total / values.length;

const percentage = cgpa * 10;

result.innerHTML = `

    <strong>ACADEMIC RESULT</strong><br><br>

    Subjects: ${values.length}<br>

    CGPA: ${cgpa.toFixed(2)}<br>

    Estimated Percentage: ${percentage.toFixed(2)}%

    <br><br>

    <small>
    Percentage is calculated using CGPA × 10 as an estimate.
    Check your university's official conversion rule.
    </small>

`;

}

// ======================================
// 5. SCIENTIFIC CALCULATOR
// ======================================

function scientificHTML() {

return `

    <h3>Scientific Calculator</h3>

    <input
        id="calc-display"
        class="calc-display"
        type="text"
        value="0"
        readonly
    >

    <div class="calc-grid">

        <button onclick="calcClear()">AC</button>
        <button onclick="calcDelete()">DEL</button>
        <button class="operator" onclick="calcInput('(')">(</button>
        <button class="operator" onclick="calcInput(')')">)</button>

        <button onclick="calcInput('7')">7</button>
        <button onclick="calcInput('8')">8</button>
        <button onclick="calcInput('9')">9</button>
        <button class="operator" onclick="calcInput('/')">÷</button>

        <button onclick="calcInput('4')">4</button>
        <button onclick="calcInput('5')">5</button>
        <button onclick="calcInput('6')">6</button>
        <button class="operator" onclick="calcInput('*')">×</button>

        <button onclick="calcInput('1')">1</button>
        <button onclick="calcInput('2')">2</button>
        <button onclick="calcInput('3')">3</button>
        <button class="operator" onclick="calcInput('-')">−</button>

        <button onclick="calcInput('0')">0</button>
        <button onclick="calcInput('.')">.</button>
        <button class="equal" onclick="calcAnswer()">=</button>
        <button class="operator" onclick="calcInput('+')">+</button>

        <button class="operator" onclick="calcInput('Math.sqrt(')">√</button>
        <button class="operator" onclick="calcInput('Math.sin(')">sin</button>
        <button class="operator" onclick="calcInput('Math.cos(')">cos</button>
        <button class="operator" onclick="calcInput('Math.tan(')">tan</button>

        <button class="operator" onclick="calcInput('Math.PI')">π</button>
        <button class="operator" onclick="calcInput('Math.log10(')">log</button>
        <button class="operator" onclick="calcInput('Math.log(')">ln</button>
        <button class="operator" onclick="calcInput('**')">xʸ</button>

    </div>

    <p style="color:#8995a8;font-size:10px;margin-top:15px;">
        Trigonometric functions use radians.
    </p>

`;

}

function calcInput(value) {

const display = document.getElementById("calc-display");

if (!display) return;

if (display.value === "Error") {
    display.value = "";
}

if (display.value === "0" &&
    /^[0-9.]$/.test(value)) {

    display.value = value;

} else {

    display.value += value;

}

}

function calcClear() {

const display = document.getElementById("calc-display");

if (display) display.value = "0";

}

function calcDelete() {

const display = document.getElementById("calc-display");

if (!display) return;

display.value = display.value.slice(0, -1) || "0";

}

function calcAnswer() {

const display = document.getElementById("calc-display");

if (!display) return;

const expression = display.value;

const allowed = /^[0-9+\-*/().\sA-Za-z]*$/;

const allowedMath =
    /^(?:Math\.(?:sqrt|sin|cos|tan|log|log10|PI)|[0-9+\-*/().\s])*$/;

if (!allowed.test(expression) || !allowedMath.test(expression)) {

    display.value = "Error";
    return;

}

try {

    const answer = Function(
        '"use strict"; return (' + expression + ')'
    )();

    if (typeof answer !== "number" || !Number.isFinite(answer)) {

        display.value = "Error";
        return;

    }

    display.value = Number(answer.toPrecision(12)).toString();

}

catch (error) {

    display.value = "Error";

}

}

// ======================================
// 6. ENGINEERING FORMULA LIBRARY
// ======================================

function formulaHTML() {

return `

    <h3>Engineering Knowledge Base</h3>


    <div class="formula-card">

        <h4>ELECTRICAL ENGINEERING</h4>

        <p>
            Ohm's Law: V = IR<br>
            Electrical Power: P = VI<br>
            Power: P = I²R<br>
            Resistance: R = V/I
        </p>

    </div>


    <div class="formula-card">

        <h4>MECHANICAL ENGINEERING</h4>

        <p>
            Torque: T = F × r<br>
            Velocity: v = d/t<br>
            Acceleration: a = (v-u)/t<br>
            Mechanical Power: P = 2πNT/60
        </p>

    </div>


    <div class="formula-card">

        <h4>MATHEMATICS</h4>

        <p>
            Circle Area: A = πr²<br>
            Circle Circumference: C = 2πr<br>
            Pythagoras: a² + b² = c²<br>
            Quadratic Equation: x = (-b ± √(b²-4ac))/2a
        </p>

    </div>


    <div class="formula-card">

        <h4>FLUID MECHANICS</h4>

        <p>
            Pressure: P = F/A<br>
            Density: ρ = m/V<br>
            Hydrostatic Pressure: P = ρgh<br>
            Flow Rate: Q = AV
        </p>

    </div>


    <div class="formula-card">

        <h4>THERMODYNAMICS</h4>

        <p>
            Heat: Q = mcΔT<br>
            Efficiency: η = Output/Input × 100<br>
            Ideal Gas Law: PV = nRT
        </p>

    </div>

`;

}

// ======================================
// 7. PARTICLE ANIMATION
// ======================================

const canvas = document.getElementById("particles");

const ctx = canvas.getContext("2d");

let particles = [];

let width = 0;
let height = 0;

let animationFrame;

let particleCount = 0;

function resizeCanvas() {

const ratio = Math.min(window.devicePixelRatio || 1, 1.5);

width = window.innerWidth;
height = window.innerHeight;

canvas.width = width * ratio;
canvas.height = height * ratio;

canvas.style.width = width + "px";
canvas.style.height = height + "px";

ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

initParticles();

}

class Particle {

constructor() {

    this.x = Math.random() * width;
    this.y = Math.random() * height;

    this.vx = (Math.random() - 0.5) * 0.4;
    this.vy = (Math.random() - 0.5) * 0.4;

    this.size = Math.random() * 1.5 + 0.5;

}


move() {

    this.x += this.vx;
    this.y += this.vy;

    if (this.x < 0 || this.x > width) this.vx *= -1;

    if (this.y < 0 || this.y > height) this.vy *= -1;

}


draw() {

    ctx.beginPath();

    ctx.arc(
        this.x,
        this.y,
        this.size,
        0,
        Math.PI * 2
    );

    ctx.fillStyle = "rgba(22,140,255,0.8)";

    ctx.fill();

}

}

function initParticles() {

particleCount = Math.min(
    45,
    Math.floor(width * height / 16000)
);

particles = [];

for (let i = 0; i < particleCount; i++) {

    particles.push(new Particle());

}

}

function animateParticles() {

if (document.hidden) {

    animationFrame = null;
    return;

}

ctx.clearRect(0, 0, width, height);

particles.forEach((p, i) => {

    p.move();
    p.draw();

    for (let j = i + 1; j < particles.length; j++) {

        const other = particles[j];

        const dx = p.x - other.x;
        const dy = p.y - other.y;

        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance < 100) {

            ctx.beginPath();

            ctx.moveTo(p.x, p.y);
            ctx.lineTo(other.x, other.y);

            ctx.strokeStyle =
                `rgba(22,140,255,${0.15 * (1 - distance / 100)})`;

            ctx.lineWidth = 0.7;

            ctx.stroke();

        }

    }

});

animationFrame = requestAnimationFrame(animateParticles);

}

function startParticleAnimation() {

if (!animationFrame && !document.hidden) {

    animateParticles();

}

}

window.addEventListener("resize", resizeCanvas);

document.addEventListener("visibilitychange", () => {

if (document.hidden) {

    if (animationFrame) {
        cancelAnimationFrame(animationFrame);
        animationFrame = null;
    }

} else {

    startParticleAnimation();

}

});

resizeCanvas();

startParticleAnimation();

// ======================================
// 8. SYSTEM BOOT ANIMATION
// ======================================

window.addEventListener("load", function () {

const bar = document.getElementById("loader-bar");

const status = document.getElementById("boot-status");

const screen = document.getElementById("boot-screen");

const messages = [

    "INITIALIZING SYSTEM...",
    "LOADING ENGINEERING TOOLS...",
    "CONNECTING MODULES...",
    "SYSTEM ONLINE."

];

let progress = 0;

const loading = setInterval(function () {

    progress += 2;

    bar.style.width = progress + "%";

    const index = Math.min(
        Math.floor(progress / 26),
        messages.length - 1
    );

    status.textContent = messages[index];

    if (progress >= 100) {

        clearInterval(loading);

        setTimeout(function () {

            screen.style.opacity = "0";

            setTimeout(function () {

                screen.style.display = "none";

            }, 800);

        }, 400);

    }

}, 40);

});

// ======================================
// 9. INITIALIZE DEFAULT TOOL SETTINGS
// ======================================

updateInitialSettings();

function updateInitialSettings() {

// Default settings are initialized
// when their respective tools are opened.

console.log("INQUISITIVE TOOLS ONLINE");

}
