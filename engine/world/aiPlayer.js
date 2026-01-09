اريد تحويله إلى git hub
engine/world/aiPlayer.js
class AIPlayer extends ControlledEntity {
constructor(x, y) {
super(x, y);
this.speed = 160;
}

think(world, dt) {  
    const ball = world.ball;  
    if (!ball) return;  

    const dx = ball.x - this.x;  
    const dy = ball.y - this.y;  
    const dist = Math.hypot(dx, dy);  

    if (dist > 10) {  
        this.vx = (dx / dist) * this.speed;  
        this.vy = (dy / dist) * this.speed;  
    } else {  
        this.vx = 0;  
        this.vy = 0;  
    }  
}  

update(dt, world) {  
    this.think(world, dt);  
    super.update(dt);  
}

}

engine/core.js
const Engine = {
Time: null,
State: null,
Loop: null,
Render: null,
World: null,
Input: null,
player: null,
enemy: null,
onBoot() {
this.player = new ControlledEntity(300, 300);
this.enemy = new AIPlayer(600, 300);
this.World.entities.push(this.player);
this.World.entities.push(this.enemy);
},
onUpdate(dt) {
if (this.player) {
PlayerController.apply(this.player, this.Input, dt);
if (this.World && this.World.ball) {
Interactions.playerBall(this.player, this.World.ball);
}
}

if (this.enemy && this.World.ball) {  
        Interactions.playerBall(this.enemy, this.World.ball);  
    }  

    this.World.update(dt);  
      
    Bounds.apply(this.player);  
    Bounds.apply(this.enemy);  
    Bounds.apply(this.World.ball);  

    const goal = Goals.check(this.World.ball);  
    if (goal) {  
        Score.goal(goal);  
        this.World.ball.x = 400;  
        this.World.ball.y = 300;  
        this.World.ball.vx = 0;  
        this.World.ball.vy = 0;  
    }  

    this.Render.draw();  
},  
onStateChange: (from, to) => {},  
init() {  
    this.Time = EngineTime;  
    this.State = EngineState;  
    this.Loop = EngineLoop;  
    this.Render = EngineRender;  
    this.World = World;  
    this.Input = Input;  
    this.State.core = this;  
    this.Render.init();  
    this.World.init();  
    this.Input.init();  
    this.onBoot();  
    this.Loop.start(this);  
}

};

engine/render/core.js
const EngineRender = {
canvas: null,
renderer: null,
init() {
this.renderer = CanvasRenderer;
this.canvas = this.renderer.init();
},
clear() {
this.renderer.clear();
},
draw() {
this.clear();
this.drawPitch();
this.drawGoals();
this.drawPlayer(Engine.enemy, "red");
this.drawPlayer(Engine.player, "cyan");
if (Engine.World && Engine.World.ball) {
this.drawBall(Engine.World.ball);
}
},
drawPlayer(p, color) {
if (!p) return;
const ctx = this.renderer.ctx;
ctx.fillStyle = color;
ctx.beginPath();
ctx.arc(p.x, p.y, 12, 0, Math.PI * 2);
ctx.fill();
},
drawGoals() {
const ctx = this.renderer.ctx;
ctx.fillStyle = "rgba(255,255,255,0.2)";
ctx.fillRect(40, (this.renderer.height/2)-60, 10, 120);
ctx.fillRect(this.renderer.width-50, (this.renderer.height/2)-60, 10, 120);
},
drawBall(ball) {
const ctx = this.renderer.ctx;
ctx.fillStyle = "white";
ctx.beginPath();
ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
ctx.fill();
},
drawPitch() {
const ctx = this.renderer.ctx;
const w = this.renderer.width;
const h = this.renderer.height;
ctx.strokeStyle = "rgba(255, 255, 255, 0.3)";
ctx.lineWidth = 2;
ctx.strokeRect(50, 50, w - 100, h - 100);
ctx.beginPath();
ctx.moveTo(w / 2, 50);
ctx.lineTo(w / 2, h - 50);
ctx.stroke();
ctx.beginPath();
ctx.arc(w / 2, h / 2, 80, 0, Math.PI * 2);
ctx.stroke();
}
};

النسخة النهائية – PHASE 10
