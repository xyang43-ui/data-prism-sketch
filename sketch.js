/**
 * DATA PRISM - Conceptual Sketch Drawing (p5.js)
 * Logic: Audio-driven particle deconstruction.
 */

let particles = [];
let numParticles = 1000;
let noiseScale = 0.01;

function setup() {
  let canvas = createCanvas(800, 600);
  canvas.parent('canvas-container');
  // Initialize particles
  for (let i = 0; i < numParticles; i++) {
    particles.push(new Particle());
  }
}

function draw() {
  // Semi-transparent background for motion blur effect
  background(15, 15, 25, 40); 
  
  // 1. Draw Simulated Handheld Frame
  drawDeviceFrame();

  // 2. Simulate Audio Interaction
  // Click mouse to simulate an audio peak triggering turbulence
  let audioIntensity = mouseIsPressed ? 18 : 3; 
  
  for (let p of particles) {
    p.update(audioIntensity);
    p.display();
  }
}

class Particle {
  constructor() {
    this.pos = createVector(random(150, 650), random(120, 480));
    this.vel = createVector(random(-0.5, 0.5), random(-0.5, 0.5));
    this.acc = createVector(0, 0);
    this.maxSpeed = 2;
    this.color = color(random(50, 200), random(150, 255), 255, 180);
  }

  update(intensity) {
    // Audio Turbulence logic
    let n = noise(this.pos.x * noiseScale, this.pos.y * noiseScale, frameCount * 0.005);
    let angle = n * TWO_PI * (intensity * 0.5);
    let steer = p5.Vector.fromAngle(angle);
    steer.setMag(0.05 * intensity);
    
    this.acc.add(steer);
    this.vel.add(this.acc);
    this.vel.limit(this.maxSpeed + intensity/4);
    this.pos.add(this.vel);
    this.acc.mult(0);

    // Bounce off the internal camera viewport boundaries
    if (this.pos.x < 155 || this.pos.x > 645) this.vel.x *= -1;
    if (this.pos.y < 125 || this.pos.y > 475) this.vel.y *= -1;
  }

  display() {
    noStroke();
    fill(this.color);
    let size = map(noise(this.pos.x, this.pos.y, frameCount*0.01), 0, 1, 1, 3.5);
    ellipse(this.pos.x, this.pos.y, size);
  }
}

function drawDeviceFrame() {
  // Handheld Casing UI
  noFill();
  stroke(0, 210, 255, 80);
  strokeWeight(1);
  rect(150, 100, 500, 400, 10); 
  
  // Technical Crosshairs
  stroke(255, 20);
  line(400, 100, 400, 500);
  line(150, 300, 650, 300);
  
  // Lens Marker
  ellipse(400, 300, 40);
  
  // Labels
  fill(0, 210, 255, 150);
  noStroke();
  textSize(10);
  text("LENS_INPUT: ACTIVE", 160, 115);
  text("MIC_SENSOR: ANALYZING", 160, 130);
  text("COORD: " + floor(mouseX) + "," + floor(mouseY), 540, 490);
}
