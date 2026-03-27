import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import nodemailer from 'nodemailer';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// ── Nodemailer transporter ──────────────────────────────────────────────────
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS, // Gmail App Password
    },
});

// ── Routes ──────────────────────────────────────────────────────────────────
app.get('/api/health', (req, res) => {
    res.json({ status: 'success', message: 'Backend is running successfully!' });
});

// POST /api/send-order-confirmation
app.post('/api/send-order-confirmation', async (req, res) => {
    const { customerName, customerEmail, items, totalPrice, orderId } = req.body;

    if (!customerEmail || !items || !totalPrice) {
        return res.status(400).json({ error: 'Missing required order details.' });
    }

    // Build the items table for the email
    const itemRows = items
        .map(({ name, quantity, price }) =>
            `<tr>
                <td style="padding:8px 12px;border-bottom:1px solid #f0f0f0">${name}</td>
                <td style="padding:8px 12px;border-bottom:1px solid #f0f0f0;text-align:center">${quantity}</td>
                <td style="padding:8px 12px;border-bottom:1px solid #f0f0f0;text-align:right">₹${(price * quantity).toLocaleString('en-IN')}</td>
            </tr>`
        )
        .join('');

    const emailHtml = `
    <!DOCTYPE html>
    <html>
    <head><meta charset="UTF-8"/></head>
    <body style="margin:0;padding:0;background:#f5f5f5;font-family:'Segoe UI',Arial,sans-serif">
      <div style="max-width:600px;margin:40px auto;background:#fff;border-radius:16px;overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,0.08)">
        
        <!-- Header -->
        <div style="background:linear-gradient(135deg,#7c3aed,#3b82f6);padding:36px 40px;text-align:center">
          <h1 style="margin:0;color:#fff;font-size:26px;font-weight:800;letter-spacing:-0.5px">🛍️ KL Store</h1>
          <p style="margin:8px 0 0;color:rgba(255,255,255,0.85);font-size:15px">Order Confirmation</p>
        </div>

        <!-- Body -->
        <div style="padding:36px 40px">
          <h2 style="margin:0 0 6px;color:#1a1a2e;font-size:20px">Thank you, ${customerName}! 🎉</h2>
          <p style="margin:0 0 24px;color:#555;font-size:15px">
            Your order has been placed successfully. We'll get it ready for you shortly.
          </p>

          <!-- Order ID -->
          <div style="background:#f8f6ff;border:1px solid #e5d9ff;border-radius:10px;padding:14px 20px;margin-bottom:28px">
            <span style="font-size:13px;color:#7c3aed;font-weight:700;text-transform:uppercase;letter-spacing:0.05em">Order ID</span>
            <p style="margin:4px 0 0;font-size:17px;font-weight:800;color:#1a1a2e;font-family:monospace">#${orderId}</p>
          </div>

          <!-- Items Table -->
          <h3 style="margin:0 0 12px;color:#1a1a2e;font-size:15px;text-transform:uppercase;letter-spacing:0.05em">Order Summary</h3>
          <table style="width:100%;border-collapse:collapse;font-size:14px">
            <thead>
              <tr style="background:#f8f6ff">
                <th style="padding:10px 12px;text-align:left;color:#7c3aed;font-weight:700">Product</th>
                <th style="padding:10px 12px;text-align:center;color:#7c3aed;font-weight:700">Qty</th>
                <th style="padding:10px 12px;text-align:right;color:#7c3aed;font-weight:700">Price</th>
              </tr>
            </thead>
            <tbody>${itemRows}</tbody>
          </table>

          <!-- Total -->
          <div style="margin-top:16px;padding:14px 20px;background:#f8f6ff;border-radius:10px;display:flex;justify-content:space-between">
            <span style="font-weight:800;color:#1a1a2e;font-size:16px">Grand Total</span>
            <span style="font-weight:800;color:#7c3aed;font-size:18px">₹${totalPrice.toLocaleString('en-IN')}</span>
          </div>

          <!-- Delivery Note -->
          <div style="margin-top:28px;padding:16px 20px;background:#f0fdf4;border:1px solid #bbf7d0;border-radius:10px">
            <p style="margin:0;color:#166534;font-size:14px">
              🚚 <strong>Free Shipping</strong> — Your order will be delivered within 3–5 business days.
            </p>
          </div>

          <p style="margin:28px 0 0;color:#888;font-size:13px;text-align:center">
            Questions? Reply to this email or contact us at support@klstore.com
          </p>
        </div>

        <!-- Footer -->
        <div style="background:#fafafa;padding:24px 40px;text-align:center;border-top:1px solid #f0f0f0">
          <p style="margin:0;color:#aaa;font-size:12px">© 2026 KL Store · All Rights Reserved</p>
        </div>
      </div>
    </body>
    </html>
    `;

    try {
        await transporter.sendMail({
            from: `"KL Store" <${process.env.EMAIL_USER}>`,
            to: customerEmail,
            subject: `✅ Order Confirmed — #${orderId} | KL Store`,
            html: emailHtml,
        });

        res.json({ success: true, message: 'Confirmation email sent!' });
    } catch (error) {
        console.error('Email error:', error);
        res.status(500).json({ error: 'Failed to send confirmation email.', details: error.message });
    }
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
