require('dotenv').config();
const express = require('express');

const nodemailer = require('nodemailer');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

app.post('/send-otp', async (req, res) => {
  const { email, otp } = req.body;

  try {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
    auth: {
     user: process.env.EMAIL_USER,
     pass: process.env.EMAIL_PASS
    },
    });

    await transporter.sendMail({
      from: '"Marathon App" <trackzmarathon@gmail.com>',
      to: email,
      subject: 'Your OTP Code',
      text: `Your OTP is ${otp}. It expires in 5 minutes.`,
    });

    res.json({ success: true });
  } catch (error) {
    console.error('Email error:', error);
    res.json({ success: false, error: error.message });
  }
});

app.post('/send-order', async (req, res) => {
  const { email, orderSummary } = req.body;

  try {
    const transporter = nodemailer.createTransport({
      service: 'gmail',
    auth: {
     user: process.env.EMAIL_USER,
     pass: process.env.EMAIL_PASS
     },
    });

    await transporter.sendMail({
      from: '"Marathon App" <trackzmarathon@gmail.com>',
      to: email,
      subject: 'Order Confirmation',
      text: `Thank you for your order!\n\n${orderSummary}\n\nDelivery will be in 7 days.`,
    });

    res.json({ success: true });
  } catch (error) {
    console.error('Email error:', error);
    res.json({ success: false, error: error.message });
  }
});

app.listen(3000, () => console.log('Server running on port 3000'));