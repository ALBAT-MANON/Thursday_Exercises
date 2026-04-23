//Q1
const shop = [
  { name: "Indomie",  price: 500,  quantity: 20 },
  { name: "Akabanga", price: 2500, quantity: 6  },
  { name: "Fanta",    price: 600,  quantity: 0  },
];

console.log(shop[0].name);

console.log(shop[shop.length - 1].price);

shop[1].quantity = 100;

console.log(shop.length);

shop.push({ name: "Water", price: 300, quantity: 50 });

console.log(shop.length);

console.log(shop[1]);

//Q2
function describeProduct(product) {
  return `${product.name} — ${product.price} RWF, ${product.quantity} units`;
}

function isAffordable(product, budget) {
  return product.price <= budget;
}

const p1 = { name: "Indomie", price: 500, quantity: 20 };
const p2 = { name: "Akabanga", price: 2500, quantity: 6 };
const p3 = { name: "Fanta", price: 600, quantity: 0 };

console.log(describeProduct(p1));
console.log(describeProduct(p2));
console.log(describeProduct(p3));

console.log(isAffordable(p1, 1000)); // true
console.log(isAffordable(p2, 1000)); // false
console.log(isAffordable(p3, 700));  // true

function brokenFunction(product) {
  `${product.name} — ${product.price}`;
}

console.log(brokenFunction(p1)); // undefined


//Q3
const sales = [
  { product: "Indomie",  unitsSold: 45, pricePerUnit: 500 },
  { product: "Akabanga", unitsSold: 12, pricePerUnit: 2500 },
  { product: "Fanta",    unitsSold: 80, pricePerUnit: 600 },
  { product: "Inyange",  unitsSold: 0,  pricePerUnit: 300 },
];

let totalRevenue = 0;
let zeroSalesCount = 0;
let topSeller = sales[0];

sales.forEach(sale => {
  const revenue = sale.unitsSold * sale.pricePerUnit;

  console.log(`${sale.product}: ${revenue} RWF`);

  totalRevenue += revenue;

  if (sale.unitsSold === 0) {
    zeroSalesCount++;
  }

  if (revenue > (topSeller.unitsSold * topSeller.pricePerUnit)) {
    topSeller = sale;
  }
});

console.log("Total revenue:", totalRevenue, "RWF");
console.log("Products with zero sales:", zeroSalesCount);

const topRevenue = topSeller.unitsSold * topSeller.pricePerUnit;
console.log(`Top seller: ${topSeller.product} (${topRevenue} RWF)`);


//Q4
function getRevenue(sale) {
  return sale.unitsSold * sale.pricePerUnit;
}

function getSalesStatus(sale) {
  if (sale.unitsSold === 0) return "No sales";
  if (sale.unitsSold < 20) return "Low";
  if (sale.unitsSold < 60) return "Good";
  return "Excellent";
}

const sales = [
  { product: "Indomie",  unitsSold: 45, pricePerUnit: 500 },
  { product: "Akabanga", unitsSold: 12, pricePerUnit: 2500 },
  { product: "Fanta",    unitsSold: 80, pricePerUnit: 600 },
  { product: "Inyange",  unitsSold: 0,  pricePerUnit: 300 },
];

sales.forEach(sale => {
  console.log(`${sale.product} — ${getRevenue(sale)} RWF — ${getSalesStatus(sale)}`);
});

// Second loop (accumulate)
let totalRevenue = 0;
let excellentCount = 0;

sales.forEach(sale => {
  totalRevenue += getRevenue(sale);

  if (getSalesStatus(sale) === "Excellent") {
    excellentCount++;
  }
});

console.log("Total revenue:", totalRevenue, "RWF");
console.log("Excellent performers:", excellentCount);