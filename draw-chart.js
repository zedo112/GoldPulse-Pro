
const DrawChart = {
  draw(candles) {
    const canvas = document.getElementById("goldChart");
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    const width = canvas.width;
    const height = canvas.height;

    ctx.clearRect(0, 0, width, height);

    if (!Array.isArray(candles) || candles.length === 0) {
      ctx.fillStyle = "#aab4c5";
      ctx.font = "20px Arial";
      ctx.fillText("Waiting for sample candles", 30, 50);
      return;
    }

    const highest = Math.max(...candles.map(c => c.high));
    const lowest = Math.min(...candles.map(c => c.low));
    const range = highest - lowest || 1;
    const gap = width / candles.length;
    const candleWidth = Math.max(3, gap * 0.55);

    const y = price =>
      height - ((price - lowest) / range) * (height - 30) - 15;

    candles.forEach((c, i) => {
      const x = i * gap + gap / 2;
      const rising = c.close >= c.open;

      ctx.strokeStyle = rising ? "#22c55e" : "#ef4444";
      ctx.fillStyle = ctx.strokeStyle;

      ctx.beginPath();
      ctx.moveTo(x, y(c.high));
      ctx.lineTo(x, y(c.low));
      ctx.stroke();

      const top = Math.min(y(c.open), y(c.close));
      const bodyHeight = Math.max(2, Math.abs(y(c.open) - y(c.close)));

      ctx.fillRect(
        x - candleWidth / 2,
        top,
        candleWidth,
        bodyHeight
      );
    });
  }
};

window.DrawChart = DrawChart;
