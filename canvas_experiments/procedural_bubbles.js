let canvas = document.querySelector("canvas");
console.log(canvas)
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
let c = canvas.getContext('2d');
c.fillRect(500, 500, 100, 100);
let dx = 10;
let dy = 10;
let pos_x=100, pos_y=innerHeight/2;

class Circle {
    constructor(x, y, rad, dx, dy) {
        // if (x <= rad) this.x = rad+1;
        // else this.x = x;
        // if (y <= rad) this.y = rad+1;
        // else this.y = y;
        // if (x >= innerWidth - rad) this.x = innerWidth - rad - 1;
        // else this.x = x;
        // if (y >= innerHeight - rad) this.y = innerHeight - rad - 1;
        // else this.y = y;
        this.x = (x + rad)%innerWidth;
        this.y = (y + rad)%innerHeight;
        this.module_dx = Math.abs(dx);
        this.module_dy = Math.abs(dy);

        this.rad = rad;
        this.dx = dx;
        this.dy = dy;
    }
    draw() {
        this.draw = function() {
            c.beginPath();
            c.arc(this.x, this.y, this.rad, 0, 2*Math.PI, false);
            c.stroke();
            c.fill();
        }
    }
    move() {
        if (this.x-this.rad < 0 ) 
            this.dx = this.module_dx;
        if (this.y-this.rad < 0 )
            this.dy = this.module_dy;
        if (this.x+this.rad > innerWidth) 
            this.dx = -this.module_dx;
        if (this.y+this.rad >innerHeight)
            this.dy = -this.module_dy;
        this.x += this.dx;
        this.y += this.dy;
    }
}


let circles = []
for (let i = 0; i < 100; i ++) {
    circles.push(new Circle(
        Math.random() * innerWidth, 
        Math.random() * innerHeight, 
        Math.random() * 200, 
        Math.floor((Math.random() - 0.5)*5), 
        Math.floor((Math.random() - 0.5)*5)) );
}




function animate() {
    console.log("animate")
    c.clearRect(0, 0, innerWidth, innerHeight)
    for (let i=0; i < circles.length; i ++) {
        circles[i].move();
        circles[i].draw();
    }

    c.strokeStyle = "rgba(0, 0, 244, 0.5)";
    c.fillStyle = 'rgba(0, 0, 244, 0.3)';
    c.lineWidth = 3;
    // c.fill();
    console.log(innerHeight/2);
    requestAnimationFrame(animate)
}

animate();


console.log("Finish!")