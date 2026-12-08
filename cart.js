let cart =
    JSON.parse(localStorage.getItem("cart")) || [];

const cartItems =
    document.getElementById("cartItems");

const cartSummary =
    document.getElementById("cartSummary");

function saveCart() {

    localStorage.setItem(
        "cart",
        JSON.stringify(cart)
    );

}

function renderCart() {

    cartItems.innerHTML = "";

    if (cart.length === 0) {

        cartItems.innerHTML = `
<div class="empty">
<h2>Your cart is empty</h2>
<p>Add some beautiful candles.</p>
</div>
`;

        cartSummary.innerHTML = "";

        return;

    }

    let total = 0;

    cart.forEach((item, index) => {

        total += item.price * item.quantity;

        cartItems.innerHTML += `

<div class="cart-item">

<div class="item-info">

<img src="${item.image}">

<div>
<h3>${item.name}</h3>
<p>₹${item.price}</p>
</div>

</div>

<div class="qty-controls">

<button onclick="decreaseQty(${index})">
-
</button>

<span>${item.quantity}</span>

<button onclick="increaseQty(${index})">
+
</button>

</div>

<button
class="remove-btn"
onclick="removeItem(${index})">

Remove

</button>

</div>

`;

    });

    cartSummary.innerHTML = `

<div class="summary">

<h2>Order Summary</h2>

<p>
Items:
${cart.length}
</p>

<p>
Subtotal:
₹${total}
</p>

<p>
Shipping:
FREE
</p>

<h3>
Total:
₹${total}
</h3>

<a
href="checkout.html"
class="checkout-btn">

Proceed To Checkout

</a>

</div>

`;

}

function increaseQty(index) {

    cart[index].quantity++;

    saveCart();

    renderCart();

}

function decreaseQty(index) {

    if (cart[index].quantity > 1) {

        cart[index].quantity--;

        saveCart();

        renderCart();

    }

}

function removeItem(index) {

    cart.splice(index, 1);

    saveCart();

    renderCart();

}

renderCart();