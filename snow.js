const snowCanvas = document.getElementById("snow-canvas");
if (snowCanvas) {
  const ctx = snowCanvas.getContext("2d");
  let flakes = [];

  function resizeSnow() {
    snowCanvas.width = window.innerWidth;
    snowCanvas.height = window.innerHeight;
  }

  window.addEventListener("resize", resizeSnow);
  resizeSnow();

  for (let i = 0; i < 110; i++) {
    flakes.push({
      x: Math.random() * snowCanvas.width,
      y: Math.random() * snowCanvas.height,
      r: Math.random() * 2.4 + 0.9,
      speedY: Math.random() * 1.1 + 0.35,
      speedX: Math.random() * 0.6 - 0.3
    });
  }

  function drawSnow() {
    ctx.clearRect(0, 0, snowCanvas.width, snowCanvas.height);
    ctx.fillStyle = "rgba(255, 255, 255, 0.78)";
    ctx.beginPath();
    for (const f of flakes) {
      ctx.moveTo(f.x, f.y);
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      f.y += f.speedY;
      f.x += f.speedX;
      if (f.y > snowCanvas.height) {
        f.y = -6;
        f.x = Math.random() * snowCanvas.width;
      }
    }
    ctx.fill();
    requestAnimationFrame(drawSnow);
  }

  drawSnow();
}