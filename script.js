const original = document.getElementById('original');
const ctx = original.getContext('2d');

original.width = 800;
original.height = 110;
let time = 0;

const antiNoise = document.getElementById('anti-noise');
const antiCtx = antiNoise.getContext('2d');
antiNoise.width = 800;
antiNoise.height = 110;

const phaseSlider = document.getElementById('phase');
const phaseValue = document.getElementById('phaseValue');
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
    time += 0.05;
    requestAnimationFrame(drawWave);
}

drawWave();