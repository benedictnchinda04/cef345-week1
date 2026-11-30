
const products = [
  {
    name: "Rice (50 kg bag)",
    qty: 6,
    minQty: 2,
    buy: 21000,
    sell: 23500
  },
  {
    name: "Groundnut oil (1 L)",
    qty: 1,
    minQty: 6,
    buy: 1100,
    sell: 1300
  },
  {
    name: "Sugar (1 kg)",
    qty: 0,
    minQty: 5,
    buy: 750,
    sell: 900
  },
  {
    name: "Maggi cubes (packet)",
    qty: 30,
    minQty: 10,
    buy: 900,
    sell: 1000
  }
];

// Identify products that need restocking
const lowStock = products.filter((p) => p.qty < p.minQty);

console.log("Products to restock:");

for (const p of lowStock) {
  console.log(`- ${p.name}: ${p.qty} left`);
}

// Calculate stock value at buying price
const stockValue = products.reduce(
  (total, p) => total + p.qty * p.buy,
  0
);

console.log(`Stock value at buying price: ${stockValue} XAF`);

// Calculate profit earned from selling one unit of a product
function profitPerUnit(product) {
  return product.sell - product.buy;
}

// Find product with highest profit per unit
const mostProfitable = products.reduce((best, current) =>
  profitPerUnit(current) > profitPerUnit(best) ? current : best
);

console.log("\nMost profitable product per unit:");
console.log(
  `${mostProfitable.name}: ${profitPerUnit(mostProfitable)} XAF profit per unit`
);
// Function to find products that are completely out of stock
function getOutOfStockProducts(products) {
  return products.filter((p) => p.qty === 0);
}

// Get and display out-of-stock products
const outOfStock = getOutOfStockProducts(products);

console.log("\nProducts completely out of stock:");

for (const p of outOfStock) {
  console.log(`- ${p.name}`);
}

// Calculate stock value at selling price
const sellingStockValue = products.reduce(
  (total, p) => total + p.qty * p.sell,
  0
);

console.log("\nStock value at selling price:");
console.log(`${sellingStockValue} XAF`);

// Calculate total potential profit
const totalProfit = products.reduce(
  (total, p) => total + p.qty * profitPerUnit(p),
  0
);

console.log("\nTotal potential profit if all stock is sold:");
console.log(`${totalProfit} XAF`);