
const GoldMarket = {
  symbol: "XAU/USD",
  price: null,
  bid: null,
  ask: null,
  lastUpdate: null,
  connected: false,

  update(data) {
    if (
      !data ||
      !Number.isFinite(data.price) ||
      data.price <= 0
    ) {
      throw new Error("Invalid market data");
    }

    this.price = data.price;
    this.bid = Number.isFinite(data.bid) ? data.bid : null;
    this.ask = Number.isFinite(data.ask) ? data.ask : null;
    this.lastUpdate = data.timestamp || new Date().toISOString();
    this.connected = true;

    this.render();
  },

  disconnect() {
    this.connected = false;
    this.render();
  },

  render() {
    const price = document.getElementById("price");
    const status = document.getElementById("feedStatus");

    if (!price || !status) return;

    price.textContent = this.price === null
      ? "Waiting for verified data"
      : this.price.toFixed(2);

    status.textContent = this.connected
      ? "Data received · " + this.lastUpdate
      : "No verified live market connection";
  }
};

window.GoldMarket = GoldMarket;
GoldMarket.render();
