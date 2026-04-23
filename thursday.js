
//Q5

const products = [
  { name: "Indomie", category: "Food", price: 500, quantity: 20, minStockLevel: 10 },
  { name: "Akabanga", category: "Condiments", price: 2500, quantity: 4, minStockLevel: 5 },
  { name: "Inyange Water", category: "Beverages", price: 300, quantity: 0, minStockLevel: 10 },
  { name: "Fanta Orange", category: "Beverages", price: 600, quantity: 70, minStockLevel: 20 },
  { name: "Rwandan Tea", category: "Food", price: 1100, quantity: 60, minStockLevel: 15 }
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

// Test functions
console.log(getTotalValue(products[0]));
console.log(getDiscountedPrice(products[0]));
console.log(getStatus(products[1]));



// Q6 

products.forEach(product => {
  console.log(
    `${product.name} (${product.category}) — ${product.price} RWF (discounted: ${getDiscountedPrice(product)} RWF) — ${product.quantity} units — ${getStatus(product)}`
  );
});



//Q7


let totalInventoryValue = 0;
let lowStockCount = 0;

products.forEach(product => {
  totalInventoryValue += getTotalValue(product);

  if (product.quantity < product.minStockLevel) {
    lowStockCount++;
  }
});

console.log("Total inventory value:", totalInventoryValue, "RWF");
console.log("Products needing restock:", lowStockCount);



//Q8 


let mostExpensive = products[0];
let cheapest = products[0];

products.forEach(product => {
  if (product.price > mostExpensive.price) {
    mostExpensive = product;
  }

  if (product.price < cheapest.price) {
    cheapest = product;
  }
});

console.log(
  `Most expensive: ${mostExpensive.name} — ${mostExpensive.price} RWF (discounted: ${getDiscountedPrice(mostExpensive)} RWF)`
);

console.log(
  `Cheapest: ${cheapest.name} — ${cheapest.price} RWF (discounted: ${getDiscountedPrice(cheapest)} RWF)`
);

// Q9 

function getLowStockProducts(products) {
  const result = [];

  products.forEach(product => {
    if (product.quantity < product.minStockLevel) {
      result.push(product);
    }
  });

  return result;
}

const lowStock = getLowStockProducts(products);

console.log("── LOW STOCK ALERT ──");
lowStock.forEach(product => {
  console.log(`${product.name} (${product.category}) — ${product.quantity} units remaining`);
});
console.log(`${lowStock.length} product(s) need immediate attention.`);


//Q10

function getByCategory(products, category) {
  const result = [];

  products.forEach(product => {
    if (product.category === category) {
      result.push(product);
    }
  });

  return result;
}

const beverages = getByCategory(products, "Beverages");

console.log("── BEVERAGES ──");
if (beverages.length === 0) {
  console.log("No products found in category: Beverages");
} else {
  beverages.forEach(p => {
    console.log(`${p.name} — ${p.price} RWF`);
  });
  console.log(`${beverages.length} product(s) in Beverages.`);
}

const food = getByCategory(products, "Food");

console.log("── FOOD ──");
if (food.length === 0) {
  console.log("No products found in category: Food");
} else {
  food.forEach(p => {
    console.log(`${p.name} — ${p.price} RWF`);
  });
  console.log(`${food.length} product(s) in Food.`);
}


//Q11

console.log("=".repeat(37));
console.log("=== KIGALI SHOP INVENTORY REPORT ===");

products.forEach(product => {
  console.log(
    `${product.name} (${product.category}) — ${getStatus(product)} — ${getTotalValue(product)} RWF — disc: ${getDiscountedPrice(product)} RWF`
  );
});

console.log("─".repeat(37));

console.log("Total products:", products.length);
console.log("Total inventory value:", totalInventoryValue, "RWF");
console.log("Products needing restock:", lowStockCount);

console.log(`Most expensive: ${mostExpensive.name} (${mostExpensive.price} RWF)`);
console.log(`Cheapest: ${cheapest.name} (${cheapest.price} RWF)`);

console.log("─".repeat(37));

console.log("Insight: Inyange Water is out of stock.");
console.log("         Reorder before the next market day.");

console.log("=".repeat(37));