const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");
canvas.height = innerHeight;
canvas.width = innerWidth; 
let mouse = {
    x: undefined,
    y: undefined
}

window.addEventListener("resize", (event) => {
    canvas.height = innerHeight;
    canvas.width = innerWidth;
});

canvas.onmousemove = (event) => {
    // console.log(mouse)
    mouse.x = event.x;
    mouse.y = event.y;
}

class Particle {
    constructor(effect, x, y, size, color) {
        this.effect = effect;
        this.color = color;      // r g b a
        this.colorStr = `rgba(${color[0]}, ${color[1]}, ${color[2]}, ${color[3]/255})`;
        console.log(color);
        this.originalX = x;
        this.originalY = y;
        // this.originalX = Math.random()*innerWidth;
        // this.originalY = Math.random()*innerHeight;
        this.size = size-2;
    }

    draw() {
        this.setColor()
        // console.log(this.originalX, this.originalY, this.size, this.size)
        // this.effect.context.fillRect(this.originalX, this.originalY, this.size, this.size)
        this.effect.ctx.fillStyle = this.colorStr;
        // console.log('draw particle')
        this.effect.ctx.fillRect(this.originalX, this.originalY, this.size, this.size);
    }

    setColor() {
        const dist = Math.hypot(mouse.x - this.originalX, mouse.y - this.originalY);
        if (dist < 20) {
            // this.colorStr = `rgba(${this.color[0]}, ${this.color[1]}, ${this.color[2]}, ${0})`;
            this.colorStr = 'white';
        }
        else if (dist < 40) {
            this.colorStr = "rgba(255, 255, 255, 0.7)";
        } else if (dist < 60) {
            this.colorStr = "rgba(255, 255, 255, 0.3)";
        }
        else {
            this.colorStr = `rgba(${this.color[0]}, ${this.color[1]}, ${this.color[2]}, ${this.color[3]/255})`;
        }
    }
}

class Effect {
    constructor(context) {
        this.ctx = context;
        this.cellSize = 7;
        this.particles = [];

        this.image = new Image();
        // this.image.width = innerWidth;
        this.image.src = "vox_machina.jpg";
        console.log(this.image);
        this.image.addEventListener("load", () => {
            this.ctx.drawImage(this.image, 0, 0);
            const data = this.ctx.getImageData(0, 0, innerWidth, innerHeight).data;
            this.ctx.clearRect(0, 0, innerWidth, innerHeight);

            console.log(data);

            for ( let y = 0; y < innerHeight; y += this.cellSize ) {
                for ( let x = 0; x < innerWidth; x += this.cellSize ) {
                    const index = (y * innerWidth + x) * 4;
                    if (data[index + 3] > 0) {
                        this.particles.push(new Particle(this, x, y, this.cellSize, [data[index], data[index+1], data[index+2], data[index+3]]));
                    }
                }
            }
            // console.log(this.particles)
    // effect.draw();

        });

    }

    draw() {
        // console.log('darw effect')
        // console.log(this.particles);
        this.particles.forEach((particle) => particle.draw());
    }
}


const effect = new Effect(ctx);

function animate() {
    // console.log('frame')
    effect.draw();
    requestAnimationFrame(animate);
}
animate();

