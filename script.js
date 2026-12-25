const original = document.getElementById('original');
const ctx = original.getContext('2d');

original.width = 800;
original.height = 110;

function drawWave() {
    ctx.clearRect(0, 0, original.width, original.height);

    ctx.beginPath();
    ctx.strokeStyle = "#438af5";
    ctx.lineWidth = 3;

    for (let x = 0; x <= original.width; x++) {
        let y = 55 + Math.sin(x * 0.025) * 35;

        if (x === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
    }

    ctx.stroke();
}

drawWave();