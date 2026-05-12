const express = require('express');
const router = express.Router();
const passport = require('passport');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const { body, validationResult } = require('express-validator');
const { users, refreshTokens } = require('../models/db');
const { authLimiter } = require('../middleware/security');

function generateTokens(user) {
    const payload = { id: user.id, email: user.email, role: user.role };
    const accessToken = jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '15m' });
    const refreshToken = jwt.sign(payload, process.env.JWT_REFRESH_SECRET, { expiresIn: '7d' });
    return { accessToken, refreshToken };
}

// Реєстрація [cite: 183-196, 588]
router.post('/register', authLimiter, [
    body('email').isEmail().normalizeEmail(),
    body('password').isLength({ min: 8 }).trim().escape()
], async (req, res) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const { email, password, role } = req.body;
    if (users.find(u => u.email === email)) return res.status(400).json({ error: 'Користувач вже існує' });
    
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = { id: Date.now().toString(), email, password: hashedPassword, role: role || 'resident' };
    users.push(newUser);
    res.status(201).json({ message: 'Реєстрація успішна' });
});

// Логін [cite: 307-318, 589]
router.post('/login', authLimiter, (req, res, next) => {
    passport.authenticate('local', (err, user, info) => {
        if (!user) return res.status(401).json({ error: info.message || 'Невірний логін або пароль' });
        
        req.logIn(user, (err) => {
            const tokens = generateTokens(user);
            refreshTokens.push(tokens.refreshToken);
            res.json({ user: { id: user.id, email: user.email, role: user.role }, ...tokens });
        });
    })(req, res, next);
});

module.exports = router;