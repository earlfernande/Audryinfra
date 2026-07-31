import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { Resend } from "resend";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

const resend = new Resend(process.env.RESEND_API_KEY);

console.log(
  "API KEY STATUS:",
  process.env.RESEND_API_KEY ? "Loaded" : "Missing"
);

app.post("/send-email", async (req, res) => {
  console.log("========== NEW REQUEST ==========");
  console.log(req.body);

  try {
    const { name, email, phone, subject, message } = req.body;

    const response = await resend.emails.send({
      // This MUST be a verified sender in your Resend account
      from: "INFINYT 3D <noreply@infinyt3d.com>",

      // Email that receives the contact form
      to: ["ryan.vaz@infinyt3d.com"],

      // Reply goes to the customer
      replyTo: email,

      subject: `New Contact Form: ${subject}`,

      html: `
        <div style="font-family:Arial,sans-serif;padding:20px;">
          <h2>📩 New Contact Form Submission</h2>
          <hr>

          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Phone:</strong> ${phone}</p>
          <p><strong>Subject:</strong> ${subject}</p>

          <p><strong>Message:</strong></p>
          <p>${message}</p>

          <hr>

          <p>
            <small>
              This email was automatically generated from your website.
            </small>
          </p>
        </div>
      `,
    });

    console.log("========== RESEND RESPONSE ==========");
    console.dir(response, { depth: null });

    res.status(200).json({
      success: true,
      data: response,
    });

  } catch (error) {

    console.log("========== RESEND ERROR ==========");
    console.dir(error, { depth: null });

    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

app.listen(3000, () => {
  console.log("==================================");
  console.log("🚀 Server running on http://localhost:3000");
  console.log("==================================");
});
