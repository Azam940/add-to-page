async function fetchData() {
    const response = await fetch("https://api.escuelajs.co/api/v1/products");
    const data = await response.json();
    return data;
}

const container = document.querySelector('.container');
const wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

const isInwishlist = (product) => {
    return wishlist.some((item) => item.id === product.id);
};

function truncateText(text, maxLength) {
    return text.length > maxLength ? text.slice(0, maxLength) + "..." : text;
}

fetchData().then(carts => {
    carts.slice(0, 16).map(item => {
        const card = document.createElement('div');
        card.classList.add('product_cart');

        const imgSrc = Array.isArray(item.images) && item.images.length > 0
            ? item.images[0]
            : "https://via.placeholder.com/200x200?text=No+Image";

        const btnContent = isInwishlist(item) ? "Added" : "Add to Cart";
        const shortTitle = truncateText(item.title, 40);

        card.innerHTML = `
          <button class="btnn">Vegetable</button>
          <img src="${imgSrc}" alt="${item.title}"/>
          <h1>${shortTitle}</h1>
          <div class="price_rating>
          <p class="price">$${item.price}</p>
          <div class="rating">★★★★★</div>
          </div>
          <button class="btn-wishlist">${btnContent}</button>
        `;

        const btnWishlist = card.querySelector(".btn-wishlist");

        btnWishlist.addEventListener("click", () => {
            const index = wishlist.findIndex(product => product.id === item.id);
            if (index === -1) {
                wishlist.push(item);
                btnWishlist.textContent = 'Added';
            } else {
                wishlist.splice(index, 1);
                btnWishlist.textContent = 'Add to Cart';
            }
            localStorage.setItem("wishlist", JSON.stringify(wishlist));
        });

        container.appendChild(card);
    });
});