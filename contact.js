import { db } from "./firebase.js";
import {
  collection,
  addDoc
} from "https://www.gstatic.com/firebasejs/12.16.0/firebase-firestore.js";

document.addEventListener("DOMContentLoaded", () => {

  const form = document.getElementById("contactForm");

  if (!form) {
    console.log("Contact form not found");
    return;
  }

  form.addEventListener("submit", async (e) => {

    e.preventDefault();

    const data = {
      name: document.getElementById("name").value.trim(),
      email: document.getElementById("email").value.trim(),
      phone: document.getElementById("phone").value.trim(),
      subject: document.getElementById("subject").value.trim(),
      message: document.getElementById("message").value.trim()
    };

    // Validation
    if (
      !data.name ||
      !data.email ||
      !data.phone ||
      !data.subject ||
      !data.message
    ) {
      alert("Please fill in all fields.");
      return;
    }

    try {

      console.log("Saving to Firestore...");

      await addDoc(collection(db, "contacts"), {
        ...data,
        createdAt: new Date()
      });

      console.log("Saved to Firestore");

      console.log("Sending email...");

      const response = await fetch("http://localhost:3000/send-email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
      });

      const result = await response.json();

      console.log(result);

      if (!response.ok) {
        throw new Error(result.error || "Failed to send email.");
      }

      alert("✅ Message sent successfully!");

      form.reset();

    } catch (error) {

      console.error("ERROR:", error);

      alert("❌ " + error.message);

    }

  });

});