let seaweeds = [];
let bubbles = [];

function setup() {
  let canvas = createCanvas(windowWidth, windowHeight);
  canvas.style('position', 'fixed');
  canvas.style('top', '0');
  canvas.style('left', '0');
  canvas.style('z-index', '1');

  // 初始化海草
  for (let i = 0; i < 15; i++) {
    seaweeds.push(new Seaweed(random(width), height));
  }

  // 初始化生態氣泡
  for (let i = 0; i < 20; i++) {
    bubbles.push(new Bubble());
  }
}

function draw() {
  // 水底深藍漸層
  background(10, 30, 60);
  noStroke();
  for (let i = 0; i < height; i++) {
    let inter = map(i, 0, height, 0, 1);
    let c = lerpColor(color(20, 50, 100), color(5, 15, 30), inter);
    stroke(c);
    line(0, i, width, i);
  }

  // 繪製與更新氣泡 (聚落感)
  bubbles.forEach(b => {
    b.move();
    b.display();
  });

  // 繪製與更新海草
  seaweeds.forEach(s => {
    s.display();
  });
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}

// 海草類別
class Seaweed {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.segments = random(10, 20);
    this.len = random(15, 25);
    this.offset = random(100);
  }

  display() {
    push();
    translate(this.x, this.y);
    stroke(50, 150, 100, 200);
    strokeWeight(8);
    noFill();
    beginShape();
    let nx = 0;
    for (let i = 0; i <= this.segments; i++) {
      let angle = map(noise(this.offset + i * 0.1, frameCount * 0.01), 0, 1, -0.2, 0.2);
      nx += sin(angle) * this.len;
      let ny = -i * this.len;
      vertex(nx, ny);
    }
    endShape();
    pop();
  }
}

// 氣泡類別 (象徵生態聚落中的生命氣息)
class Bubble {
  constructor() {
    this.reset();
  }
  reset() {
    this.x = random(width);
    this.y = height + random(100);
    this.r = random(2, 10);
    this.speed = random(1, 3);
  }
  move() {
    this.y -= this.speed;
    this.x += sin(frameCount * 0.05) * 0.5;
    if (this.y < -10) this.reset();
  }
  display() {
    noStroke();
    fill(255, 255, 255, 100);
    ellipse(this.x, this.y, this.r);
  }
}