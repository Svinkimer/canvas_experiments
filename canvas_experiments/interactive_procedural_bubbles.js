const canvas = document.querySelector("canvas");
const c = canvas.getContext('2d');
const mouse = {
    x: innerWidth/2,
    y: innerHeight/2
}
canvas.width = innerWidth;
canvas.height = innerHeight;
window.addEventListener('resize', () => {
    canvas.width = innerWidth;
    canvas.height = innerHeight;
})

window.addEventListener('mousemove', (event) => {
    mouse.x = event.clientX;
    mouse.y = event.clientY;
    // console.log(mouse);
});

let variableColors = [
    'red',
    'green',
    'blue',
    'cyan',
    'aliceblue',
    'grey'
];

class Circle {
    constructor() {
        this.radius = (Math.random()+0.1)*7;
        this.minRad = this.radius;
        this.x = Math.random()*innerWidth;
        this.y = Math.random()*innerHeight;
        this.color = '#F27141';        // rgba values
        /// #F27141
        this.ccv = 3;

        this.dx = (Math.random()-0.5)*4;
        this.dy = (Math.random()-0.5)*4;
        this.speedx = Math.abs(this.dx); 
        this.speedy = Math.abs(this.dy);
        this.morphStage=0;
        this.maxMorph = Math.floor((Math.random()+0.5)*5);
        // console.log(this.maxMorph);
        this.changedColor = variableColors[Math.floor(Math.random()*variableColors.length)]
        console.log(Math.floor(Math.random()*variableColors.length))

    }
    update() {
        if (this.x < this.radius + 5)
            this.dx = this.speedx;

        if (this.x > innerWidth - this.radius - 5)
            this.dx = -this.speedx;

        if (this.y < this.radius + 5) 
            this.dy = this.speedy;
        if (this.y > innerHeight - this.radius - 5)
            this.dy = -this.speedy;

        this.x += this.dx;
        this.y += this.dy;



        if (this.isHovered()) {
            this.color = this.changedColor;
            if (this.radius < this.minRad*6)
                this.radius += 1;  
        }   
        else {
            if (this.radius > this.minRad) {
                this.radius -= 0.7;
            }
            else 
                this.color = "yellow"


        }
    }

    isHovered() {
        if (Math.pow(this.x - mouse.x, 2) + Math.pow(this.y-mouse.y, 2) < 3000)
            return true;
        return false;
    }
    demorph() {
        this.radius -= 5;
        this.morphStage--;

    }
    morph() {
        this.morphStage += 1;
        // change color (gradialy)

        // update size
        if (this.morphStage < this.maxMorph) {
            this.radius += 5;
            for (let i=0; i < 4; i++) this.color[i]+=this.colorChange[i];

        }
    }

    draw() {
        this.update();
        c.beginPath();
        c.arc(this.x, this.y, this.radius, 0, 2*Math.PI);
        c.fillStyle = this.color;
        c.fill()
    }
}
// `rgba(${this[0]}, ${this[1]}, ${this[2]}, 1)`
let circles = [];
for ( let i=0; i < 2000; i++ ) {
    circles.push(new Circle());
}
function animate (){
    c.clearRect(0, 0, innerWidth, innerHeight);
    for (let idx=0; idx < circles.length; idx++ ) {
        circles[idx].draw();
    }
    requestAnimationFrame(animate);
}

animate();


