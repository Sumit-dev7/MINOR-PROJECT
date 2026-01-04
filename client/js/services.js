window.addEventListener("DOMContentLoaded", async () => {
    const services = await fetchServices();   // from api.js
    const container = document.querySelector(".services-grid");

    // Clear old cards
    container.innerHTML = "";

    if (!services || services.length === 0) {
        container.innerHTML = "<p>No services found.</p>";
        return;
    }

    // Create cards dynamically
    services.forEach(service => {
        container.innerHTML += `
            <div class="service-card">
                <img src="${service.image || 'assets/images/default-service.jpg'}" alt="${service.name}">
                <h3>${service.name}</h3>
                <p>${service.description || 'No description available.'}</p>
                <span class="price">₹${service.price || 'N/A'}</span>

                <button class="book-btn" onclick="bookService('${service._id}', '${service.name}')">
                    Book Now
                </button>
            </div>
        `;
    });
});

// small helper function
function bookService(id, name) {
    alert(`Booking service: ${name} (ID: ${id})`);
}
