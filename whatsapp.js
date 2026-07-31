document.addEventListener("DOMContentLoaded", () => {

    const contactForm = document.getElementById("contactForm");

    // Stop if form does not exist
    if (!contactForm) {
        console.log("Contact form not found");
        return;
    }


    contactForm.addEventListener("submit", (e) => {

        e.preventDefault();


        // Get form values
        const name = document.getElementById("name")?.value.trim();
        const email = document.getElementById("email")?.value.trim();
        const phone = document.getElementById("phone")?.value.trim();
        const subject = document.getElementById("subject")?.value.trim();
        const message = document.getElementById("message")?.value.trim();


        // Validation
        if (!name || !email || !phone || !subject || !message) {

            alert("⚠️ Please fill all fields before submitting.");
            return;

        }


        // ==========================
        // YOUR WHATSAPP NUMBER
        // Add country code without +
        // Example India:
        // 919876543210
        // ==========================

        const whatsappNumber = "918408824849";


        // WhatsApp Message Format

        const whatsappMessage = 
`📩 *New Website Contact Form*

👤 *Name:*
${name}

📧 *Email:*
${email}

📱 *Phone:*
${phone}

📌 *Subject:*
${subject}

📝 *Message:*
${message}

-----------------------
Sent from Website`;



        // Create WhatsApp URL

        const whatsappURL = 
        `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;



        // Open WhatsApp

        window.open(
            whatsappURL,
            "_blank"
        );


        // Clear form

        contactForm.reset();


    });

});