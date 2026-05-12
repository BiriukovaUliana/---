const rateLimit = require('express-rate-limit');

const authLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 5, // Поставлено 1000, щоб тебе не блокувало при тестах
    message: { error: 'Забагато спроб' }
});

const apiLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 1000,
    message: { error: 'Забагато запитів' }
});

module.exports = { authLimiter, apiLimiter };