const form = document.getElementById("contactForm");

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const data = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        company: document.getElementById("company").value,
        message: document.getElementById("message").value
    };

    try {
        const response = await fetch("http://localhost:3000/send-email", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        });

        const result = await response.json();

        if (response.ok) {
            alert("Message sent successfully!");
            form.reset();
        } else {
            alert("Failed to send message.");
            console.error(result);
        }
    } catch (err) {
        console.error(err);
        alert("Unable to connect to the server.");
    }
});