const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const jwt = require('jsonwebtoken');
const crypto = require('crypto');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;
const SECRET_KEY = 'certengine_secret_key_mock';

// Path to databases
const dbDir = path.join(__dirname, '..');
const usersFile = path.join(dbDir, 'users.txt');
const feedbackFile = path.join(dbDir, 'feedback.txt');

// Helper to verify password
function verifyPassword(storedPassword, providedPassword) {
    if (!storedPassword.includes(':')) return false;
    const [hashed, salt] = storedPassword.split(':');
    const newHash = crypto.createHash('sha256').update(salt + providedPassword).digest('hex');
    return newHash === hashed;
}

// Helper to hash new password
function hashPassword(password) {
    const salt = crypto.randomBytes(16).toString('hex');
    const hashed = crypto.createHash('sha256').update(salt + password).digest('hex');
    return `${hashed}:${salt}`;
}

// --- Auth Routes ---

app.post('/api/auth/login', (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ status: 'error', message: 'Missing credentials' });
    }

    if (!fs.existsSync(usersFile)) {
        return res.status(500).json({ status: 'error', message: 'Database not found' });
    }

    const usersData = fs.readFileSync(usersFile, 'utf-8').split('\n');
    let validUser = null;

    for (const line of usersData) {
        const parts = line.trim().split(',');
        if (parts.length >= 2) {
            const [d_email, d_pass, d_name, d_subject] = parts;
            if (d_email === email && verifyPassword(d_pass, password)) {
                validUser = {
                    email: d_email,
                    name: d_name || 'Student',
                    subject: d_subject || 'General'
                };
                break;
            }
        }
    }

    if (validUser) {
        const token = jwt.sign({ email: validUser.email, name: validUser.name }, SECRET_KEY, { expiresIn: '1h' });
        res.json({
            status: 'success',
            message: 'Login successful',
            token,
            user: validUser
        });
    } else {
        res.status(401).json({ status: 'error', message: 'Invalid credentials' });
    }
});

app.post('/api/auth/register', (req, res) => {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
        return res.status(400).json({ status: 'error', message: 'Missing fields' });
    }

    if (!fs.existsSync(usersFile)) {
        fs.writeFileSync(usersFile, '', 'utf-8');
    }

    const usersData = fs.readFileSync(usersFile, 'utf-8');
    if (usersData.includes(email + ',')) {
        return res.status(400).json({ status: 'error', message: 'User already exists' });
    }

    const hashedPassword = hashPassword(password);
    const newLine = `${email},${hashedPassword},${name},General\n`;
    
    fs.appendFileSync(usersFile, newLine, 'utf-8');

    res.json({ status: 'success', message: 'Registration successful' });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
