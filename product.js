function getProduct() {
  const id = new URLSearchParams(window.location.search).get("id");
  console.log(id);
  fetch("https://fakestoreapi.com/products/" + id)
    .then((response) => response.json())
    .then((data) => displayProduct(data));
}

getProduct();

function displayProduct(product) {
  console.log(product);
}
