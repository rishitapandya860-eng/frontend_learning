const products = [
  { product: "bag", id: 1, price: 500 },
  { product: "bottle", id: 2, price: 500 },
  { product: "tiffin", id: 3, price: 500 },
  { product: "books", id: 4, price: 500 },
  { product: "pen", id: 5, price: 500 },
  { product: "pencil", id: 6, price: 500 },
  { product: "compass", id: 7, price: 500 },
  { product: "highlighter", id: 8, price: 300 },
  { product: "eraser", id: 9, price: 20 },
  { product: "ruler", id: 10, price: 50 },
];


for (const p of products) {
  console.log(p.id + ". " + p.product + " - Rs." + p.price);
}