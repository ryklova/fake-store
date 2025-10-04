let allProducts = [];
function getProducts() {
  fetch("https://fakestoreapi.com/products")
    .then((response) => response.json())
    .then((data) => {
      allProducts = data;
      displayProducts(allProducts);
    });
}
getProducts();

function displayProducts(products) {
  console.log(products);
}
