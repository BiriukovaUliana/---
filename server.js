require('dotenv').config();
const express = require('express');
const session = require('express-session');
const passport = require('passport');
const helmet = require('helmet');
const cors = require('cors');

require('./config/passport');
const authRoutes = require('./routes/auth');
const apiRoutes = require('./routes/api');
const { apiLimiter } = require('./middleware/security');

const app = express();

// ПРАВИЛЬНИЙ СИНТАКСИС HELMET:
app.use(helmet({
    contentSecurityPolicy: {
        directives: {
            defaultSrc: ["'self'"],
            scriptSrc: ["'self'", "'unsafe-inline'"],
            styleSrc: ["'self'", "'unsafe-inline'", "https://cdn.jsdelivr.net"],
            connectSrc: ["'self'", "https://cdn.jsdelivr.net"],
        }
    }
}));

app.use(cors({ origin: 'http://localhost:3000', credentials: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(session({
    secret: process.env.SESSION_SECRET || 'secret',
    resave: false,
    saveUninitialized: false,
    cookie: { httpOnly: true, maxAge: 1000 * 60 * 60 * 24 }
}));

app.use(passport.initialize());
app.use(passport.session());
app.use(express.static('public'));

app.use('/auth', authRoutes);
app.use('/api', apiLimiter, apiRoutes);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Сервер працює на http://localhost:${PORT}`));