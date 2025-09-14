const container = document.querySelector(".cart-container");
const totalElement = document.querySelector(".cart-total");
let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

function renderCart() {
    container.innerHTML = "";

    if (wishlist.length === 0) {
        container.innerHTML = "<p style='grid-column: 1/-1; text-align:center;'>Cart bo'sh 🛍️</p>";
        totalElement.textContent = "Total: $0";
        return;
    }

    let total = 0;

    wishlist.forEach((item, index) => {
        const imgSrc = Array.isArray(item.images) && item.images.length > 0
            ? item.images[0]
            : "https://via.placeholder.com/200x200?text=No+Image";

        const card = document.createElement("div");
        card.classList.add("cart-card");

        card.innerHTML = `
          <img src="${imgSrc}" alt="${item.title}">
          <h2>${item.title}</h2>
          <p class="price">$${item.price}</p>
          <button class="remove-btn">Remove</button>
        `;

        total += item.price;

        const removeBtn = card.querySelector(".remove-btn");
        removeBtn.addEventListener("click", () => {
            wishlist.splice(index, 1);
            localStorage.setItem("wishlist", JSON.stringify(wishlist));
            renderCart();
        });

        container.appendChild(card);
    });

    totalElement.textContent = `Total: $${total}`;
}

renderCart();