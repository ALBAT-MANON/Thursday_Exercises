//filter function using .filter that filters the category in an array of products and returns the products that match the category.


const product = [
  { name: "Apple", category: "Food" },
  { name: "Banana", category: "Food" },
  { name: "Coke", category: "Drinks" }
];

function filterByCategory(product, category) {
    return product.filter(product => product.category === category);
}
let food = filterByCategory(product, "Food");
let drinks = filterByCategory(product, "Drinks");

console.log("Food");