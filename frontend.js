const form = document.querySelector("#contactForm");

form.addEventListener("submit", async (e) => {

    e.preventDefault();

    const body = {

        name: document.querySelector("#name").value,
        email: document.querySelector("#email").value,
        phone: document.querySelector("#phone").value,
        company: document.querySelector("#company").value,
        message: document.querySelector("#message").value

    };

    const response = await fetch("http://localhost:3000/send-email", {

        method: "POST",

        headers: {

            "Content-Type": "application/json"

        },

        body: JSON.stringify(body)

    });

    const result = await response.json();

    console.log(result);

    alert("Email Sent!");

});