const passport = require('passport');
const LocalStrategy = require('passport-local').Strategy;
const bcrypt = require('bcrypt');
const { users } = require('../models/db');

passport.use(new LocalStrategy({
    usernameField: 'email',
    passwordField: 'password'
}, async (email, password, done) => {
    try {
        // Шукаємо користувача (ігноруючи регістр букв)
        const user = users.find(u => u.email.toLowerCase() === email.toLowerCase());
        
        if (!user) {
            return done(null, false, { message: 'Користувача не знайдено' });
        }

        // Порівнюємо пароль
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return done(null, false, { message: 'Невірний пароль' });
        }

        return done(null, user);
    } catch (err) {
        return done(err);
    }
}));

// Серіалізація: зберігаємо ID як рядок
passport.serializeUser((user, done) => {
    done(null, String(user.id));
});

// Десеріалізація: шукаємо за рядковим ID
passport.deserializeUser((id, done) => {
    const user = users.find(u => String(u.id) === String(id));
    done(null, user);
});