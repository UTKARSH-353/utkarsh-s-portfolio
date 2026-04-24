const express = require("express");
const cors = require("cors");
const nodemailer = require("nodemailer");
require("dotenv").config();

const app = express();

// middleware
app.use(cors());
app.use(express.json());

// ✅ TEST ROUTE (check in browser)
app.get("/", (req, res) => {
    res.send("Backend is working 🚀");
});

// ✅ CONTACT ROUTE (send email)
app.post("/contact", async(req, res) => {
    const { name, email, message } = req.body;

    try {
        const transporter = nodemailer.createTransport({
            service: "gmail",
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS,
            },
        });

        await transporter.sendMail({
            from: email,
            to: process.env.EMAIL_USER,
            subject: `Portfolio Message from ${name}`,
            text: `
Name: ${name}
Email: ${email}
Message: ${message}
      `,
        });

        res.json({
            success: true,
            message: "Email sent successfully ✅",
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({
            success: false,
            message: "Failed to send email ❌",
        });
    }
});

// start server
app.listen(5000, () => {
    console.log("Server running on port 5000 ");
});