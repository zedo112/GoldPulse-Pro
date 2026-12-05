
const GoldChart = {
  candles: [],
  timeframe: "5min",

  setTimeframe(value) {
    const allowed = ["1min", "5min", "15min", "1h"];

    if (!allowed.includes(value)) return;

    this.timeframe = value;
    this.render();
  },

  setCandles(data) {
    if (!Array.isArray(data)) {
      throw new Error("Invalid candle data");
    }

    this.candles = data.filter(c =>
      Number.isFinite(c.open) &&
      Number.isFinite(c.high) &&
      Number.isFinite(c.low) &&
      Number.isFinite(c.close) &&
      c.high >= Math.max(c.open, c.close) &&
      c.low <= Math.min(c.open, c.close)
    );

    this.render();
  },

  render() {
    const output = document.getElementById("chartStatus");
    if (!output) return;

    output.textContent = this.candles.length
      ? `${this.candles.length} candles loaded · ${this.timeframe}`
      : "Waiting for verified historical candles";
  }
};

window.GoldChart = GoldChart;
