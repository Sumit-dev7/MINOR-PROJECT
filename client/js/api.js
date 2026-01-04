const API_BASE_URL = "http://localhost:5000";

// Fetch all services
async function fetchServices() {
    try {
        let res = await fetch(`${API_BASE_URL}/api/services`);
        let data = await res.json();
        return data.services;
    } catch (err) {
        console.error("Error fetching services:", err);
    }
}

// Fetch all products
async function fetchProducts() {
    try {
        let res = await fetch(`${API_BASE_URL}/api/products`);
        let data = await res.json();
        return data.products;
    } catch (err) {
        console.error("Error fetching products:", err);
    }
}

// Create booking
async function createBooking(data) {
    try {
        const res = await fetch(`${API_BASE_URL}/api/bookings`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
        });
        return await res.json();
    } catch (error) {
        console.log("Booking error:", error);
    }
}


