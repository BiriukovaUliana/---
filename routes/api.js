const express = require('express');
const router = express.Router();
const { meters, users } = require('../models/db');
const { isAuthenticated, hasRole } = require('../middleware/auth');

// Перегляд показників (Resident - свої, Manager - всі) [cite: 591]
router.get('/meter/readings', isAuthenticated, (req, res) => {
    if (req.user.role === 'manager') {
        res.json(meters);
    } else {
        const userMeters = meters.filter(m => m.userId === req.user.id);
        res.json(userMeters);
    }
});

// Генерація рахунків (Manager) [cite: 592]
router.post('/bills/generate', isAuthenticated, hasRole('manager'), (req, res) => {
    res.status(201).json({ message: 'Рахунок сформовано' });
});

// GDPR: видалення даних [cite: 585, 593]
router.delete('/user/data', isAuthenticated, hasRole('resident'), (req, res) => {
    const userIndex = users.findIndex(u => u.id === req.user.id);
    if (userIndex !== -1) {
        users.splice(userIndex, 1);
        req.logout(() => res.json({ message: 'Профіль видалено' }));
    }
});

module.exports = router;