const jwt = require('jsonwebtoken');

function isAuthenticated(req, res, next) {
    if (req.isAuthenticated()) return next();
    
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];
    
    if (!token) return res.status(401).json({ error: 'Необхідна автентифікація' });

    jwt.verify(token, process.env.JWT_SECRET, (err, user) => {
        if (err) return res.status(403).json({ error: 'Токен недійсний' });
        req.user = user;
        next();
    });
}

function hasRole(role) {
    return (req, res, next) => {
        if (req.user && req.user.role === role) return next();
        res.status(403).json({ error: 'Недостатньо прав' });
    };
}

module.exports = { isAuthenticated, hasRole };
