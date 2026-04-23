const products = [
  { name: "Indomie", category: "Food", price: 500, quantity: 20, minStockLevel: 10 },
  { name: "Akabanga", category: "Condiments", price: 2500, quantity: 4, minStockLevel: 5 },
  { name: "Water", category: "Beverages", price: 300, quantity: 0, minStockLevel: 10 },
  { name: "Fanta", category: "Beverages", price: 600, quantity: 70, minStockLevel: 20 }
];

function getTotalValue(product) {
  return product.price * product.quantity;
}

function getDiscountedPrice(product) {
  return product.price * 0.85;
}

function getStatus(product) {
  if (product.quantity === 0) return "OUT OF STOCK";
  if (product.quantity < product.minStockLevel) return "LOW STOCK";
  if (product.quantity <= 50) return "Healthy";
  return "Well stocked";
}

let totalInventoryValue = 0;
let lowStockCount = 0;

products.forEach(product => {
  const total = getTotalValue(product);
  const discounted = getDiscountedPrice(product);
  const status = getStatus(product);

  console.log(`${product.name} (${product.category}) — ${product.price} RWF — ${status} — Total: ${total} RWF — Discounted: ${discounted} RWF`);

  totalInventoryValue += total;

  if (product.quantity < product.minStockLevel) {
    lowStockCount++;
  }
});

console.log("=".repeat(37));
console.log("KIGALI SHOP — RECEIPT");
console.log("Total products:", products.length);
console.log("Total inventory value:", totalInventoryValue);
console.log("Products needing restock:", lowStockCount);