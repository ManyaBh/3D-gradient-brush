let brushSize = 60;

function setup() {
  createCanvas(800, 600);
  background(255);
  noStroke();
  colorMode(HSB, 360, 100, 100, 255); // for easy color tweaking
}

function draw() {
  if (mouseIsPressed) {
    draw3DBrush(mouseX, mouseY, brushSize, color(random(360), 80, 100));
  }
}

function draw3DBrush(x, y, size, baseColor) {
  // Paint from center outwards, shifting brightness to simulate lighting
  for (let r = size; r > 0; r -= 2) {
    let distRatio = r / size;

    // brightness: center bright, edges darker
    let b = map(distRatio, 0, 1, 100, 30);
    // alpha fade on edges
    let a = map(distRatio, 0, 1, 255, 0);

    fill(hue(baseColor), saturation(baseColor), b, a);
    ellipse(x - r * 0.15, y - r * 0.15, r, r); 
    // slight offset (-0.15) creates highlight from top-left
  }

  // Add a small highlight dot on top-left
  fill(0, 0, 100, 120);
  ellipse(x - size * 0.2, y - size * 0.2, size * 0.2, size * 0.2);
}

function keyPressed() {
  if (key === '+') brushSize += 5;
  if (key === '-' && brushSize > 5) brushSize -= 5;
  if (key === 'x') background(255);
}
