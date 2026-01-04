window.onload = async () => {
    const products = await fetchProducts();
    const container = document.querySelector(".materials-grid");

    container.innerHTML = "";

    products.forEach(p => {
        container.innerHTML += `
            <div class="material-card">
                <img src="${p.image}" alt="">
                <h3>${p.name}</h3>
                <p>${p.description}</p>
                <span class="price">₹${p.price}</span>
            </div>
        `;
    });
};
