document.getElementById("bookingForm").addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const service = document.getElementById("service").value.trim();

    if (!name || !phone || !service) {
        alert("Please fill all fields");
        return;
    }

    const formData = { name, phone, service };

    const response = await createBooking(formData);  // calling API

    if (response && response.success) {
        alert("Booking successful!");
        document.getElementById("bookingForm").reset();
    } else {
        alert("Booking failed. Check backend.");
        console.log(response);
    }
});
