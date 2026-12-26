const product =[
    {name : "laptop", price: 50},
    {name : "mouse", price: 12},
    {name : "Keyboard" ,price : 30},
];
const filtered = product.filter(p => p.price > 50);
const sorted = filtered.sort((a, b) => a.name.localeCompare(b.name));
const total = sorted.reduce((sum, p) => sum + p.price, 0);

console.log(sorted); 
console.log(total);  