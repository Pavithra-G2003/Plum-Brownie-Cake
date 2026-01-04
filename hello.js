function increase() {
  const qty = document.getElementById("qty");
  qty.textContent = parseInt(qty.textContent) + 1;
}

function decrease() {
  const qty = document.getElementById("qty");
  let value = parseInt(qty.textContent);

  if (value > 1) {
    qty.textContent = value - 1;
  }
}

let cartCount = 0;

function addToCart() {
  const qty = parseInt(document.getElementById("qty").textContent);

  cartCount += qty;
  document.getElementById("cart-count").textContent = cartCount;

  alert(`Added ${qty} Plum Brownie Cake(s) to cart`);

  document.getElementById("qty").textContent = 1;
}
