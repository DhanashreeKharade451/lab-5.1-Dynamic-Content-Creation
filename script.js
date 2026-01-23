const productNameInput = document.getElementById("product-name");
const productPriceInput = document.getElementById("product-price");
const addProductButton = document.getElementById("add-product");
const cart = document.getElementById("cart");
const totalPriceSpan = document.getElementById("total-price");

let totalPrice = 0;

function updateTotalPrice(amount) {
  totalPrice += amount;
  totalPriceSpan.textContent = totalPrice.toFixed(2);
}

addProductButton.addEventListener("click", () => {
  const name = productNameInput.value.trim();
  const price = parseFloat(productPriceInput.value);

  // Validation
  if (!name || isNaN(price) || price <= 0) {
    alert("Please enter a valid product name and price");
    return;
  }

  // Create cart item
  const li = document.createElement("li");
  li.className = "cart-item";
  li.dataset.price = price;

  li.innerHTML = `
    <span>${name}</span>
    <span>$${price.toFixed(2)}</span>
    <input type="number" value="1" min="1" class="quantity">
    <button class="remove-btn">Remove</button>
  `;

  cart.appendChild(li);
  updateTotalPrice(price);

  // Clear inputs
  productNameInput.value = "";
  productPriceInput.value = "";
});

cart.addEventListener("click", (event) => {
  if (event.target.classList.contains("remove-btn")) {
    const item = event.target.closest("li");
    const price = parseFloat(item.dataset.price);
    const quantity = item.querySelector(".quantity").value;

    updateTotalPrice(-price * quantity);
    item.remove();
  }
});

cart.addEventListener("input", (event) => {
  if (event.target.classList.contains("quantity")) {
    const item = event.target.closest("li");
    const price = parseFloat(item.dataset.price);

    const oldQty = item.dataset.qty || 1;
    const newQty = event.target.value;

    const difference = price * (newQty - oldQty);
    updateTotalPrice(difference);

    item.dataset.qty = newQty;
  }
});