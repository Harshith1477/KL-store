import nodemailer from 'nodemailer';
import dotenv from 'dotenv';
dotenv.config();

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
    },
});

async function test() {
    try {
        await transporter.verify();
        console.log("SUCCESS: Credentials are valid and ready to send emails.");

        // Optional: Actually send an email to verify everything works end-to-end
        const info = await transporter.sendMail({
            from: process.env.EMAIL_USER,
            to: process.env.EMAIL_USER,
            subject: "Test Email from KL Store Backend",
            text: "If you see this, the Nodemailer setup works perfectly."
        });
        console.log("Email sent successfully: ", info.messageId);
    } catch (error) {
        console.error("ERROR loading credentials:", error);
    }
}
test();
