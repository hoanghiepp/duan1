let spine = [];
let angle = 0;

function setup() {
  createCanvas(windowWidth, windowHeight);
  stroke(255);
  strokeWeight(2);
  noFill();

  // tạo các đốt sống (spine segments)
  for (let i = 0; i < 30; i++) {
    spine.push(createVector(width / 2, height / 2));
  }
}

function draw() {
  background(0);

  // chuyển động sóng cho cột sống
  angle += 0.05;
  for (let i = 0; i < spine.length; i++) {
    let offset = sin(angle + i * 0.5) * 40;
    spine[i].x = width / 2 + offset;
    spine[i].y = height / 2 + i * 10;
  }

  // vẽ cột sống
  for (let i = 0; i < spine.length - 1; i++) {
    line(spine[i].x, spine[i].y, spine[i + 1].x, spine[i + 1].y);

    // thêm "xương sườn" 2 bên
    let dir = p5.Vector.sub(spine[i + 1], spine[i]);
    dir.normalize();
    let normal = createVector(-dir.y, dir.x).mult(10);
    line(spine[i].x, spine[i].y, spine[i].x + normal.x, spine[i].y + normal.y);
    line(spine[i].x, spine[i].y, spine[i].x - normal.x, spine[i].y - normal.y);
  }

  // chân trước
  drawLeg(spine[5], -PI / 2.5, 20);
  drawLeg(spine[5], PI / 2.5, 20);

  // chân giữa
  drawLeg(spine[15], -PI / 2.8, 25);
  drawLeg(spine[15], PI / 2.8, 25);

  // chân sau
  drawLeg(spine[25], -PI / 3, 30);
  drawLeg(spine[25], PI / 3, 30);

  // đầu
  let head = spine[0];
  ellipse(head.x, head.y - 5, 10, 10);
}

// vẽ chân từ 1 đốt sống
function drawLeg(origin, angleOffset, length) {
  let t = millis() / 500;
  let angle = angleOffset + sin(t) * 0.2;
  let x2 = origin.x + cos(angle) * length;
  let y2 = origin.y + sin(angle) * length;
  line(origin.x, origin.y, x2, y2);

  // vẽ ngón chân
  let fingers = 3;
  for (let i = -1; i <= 1; i++) {
    let fx = x2 + cos(angle + i * 0.3) * 5;
    let fy = y2 + sin(angle + i * 0.3) * 5;
    line(x2, y2, fx, fy);
  }
}
