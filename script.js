const original = document.getElementById('original');
const ctx = original.getContext('2d');

original.width = 800;
original.height = 110;
let time = 0;

const antiNoise = document.getElementById("antiNoise");
const antiCtx = antiNoise.getContext("2d");
antiNoise.width = 800;
antiNoise.height = 110;

const phaseSlider = document.getElementById("phase");
const phaseValue = document.getElementById("phaseValue");

let phase = 0;

function drawWave() {
    ctx.clearRect(0, 0, original.width, original.height);

    ctx.beginPath();
    ctx.strokeStyle = "#438af5";
    ctx.lineWidth = 3;

    for (let x = 0; x <= original.width; x++) {
        let y = 55 + Math.sin(x * 0.025 - time) * 35;

        if (x === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
    }

    ctx.stroke();
    drawAntiNoise();
    time += 0.05;
    requestAnimationFrame(drawWave);
}

function drawAntiNoise() {
    antiCtx.clearRect(0, 0, 800, 110);

    antiCtx.beginPath();
    antiCtx.strokeStyle = "#e9a23b";
    antiCtx.lineWidth = 3;

    for (let x = 0; x <= 800; x++) {
        let y = 55 + Math.sin(x * 0.025 - time + phase) * 35;

        if (x === 0) {
            antiCtx.moveTo(x, y);
        } else {
            antiCtx.lineTo(x, y);
        }
    }

    antiCtx.stroke();
}

phaseSlider.addEventListener("input", () => {
    phase = Number(phaseSlider.value) * Math.PI / 180;
    phaseValue.textContent = phaseSlider.value + "°";
});

drawWave();