// server.js - TexasDentalHealth API
const express = require('express');
const bodyParser = require('body-parser');
const rateLimit = require('express-rate-limit');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 4000;

app.use(bodyParser.json());
app.use(express.static(path.join(__dirname, '../../frontend/public')));

// rate limiter for contact submissions
const contactLimiter = rateLimit({
    windowMs: 60 * 1000, // 1 minute
    max: 6,
    message: { error: 'Too many requests, slow down.' }
});

app.get('/api/services', (req, res) => {
    const file = path.join(__dirname, '../../frontend/data/services.json');
    fs.readFile(file, 'utf8', (err, data) => {
        if (err) return res.status(500).json({ error: 'Failed to load services' });
        try {
            const json = JSON.parse(data);
            res.json(json);
        } catch (e) {
            res.status(500).json({ error: 'Invalid services data' });
        }
    });
});

app.post('/api/contact', contactLimiter, (req, res) => {
    const { name, email, phone, message } = req.body || {};
    if (!name || !email || !message) {
        return res.status(400).json({ error: 'name, email and message required' });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return res.status(400).json({ error: 'invalid email' });
    }

    const out = { name, email, phone: phone || '', message, when: new Date().toISOString() };
    const logFile = path.join(__dirname, 'contacts.log');
    fs.appendFile(logFile, JSON.stringify(out) + '\n', (err) => {
        if (err) console.error('failed to save contact', err);
    });

    // (Optional) In production you'd queue this for staff notification or send email.
    res.json({ ok: true, received: out });
});

app.get('/health', (req, res) => res.json({ status: 'ok', uptime: process.uptime() }));

app.listen(PORT, () => {
    console.log(`TexasDentalHealth Node API listening on ${PORT}`);
});
