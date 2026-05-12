// Пароль: 12345678
const users = [
    { 
        id: '1778600652646', 
        email: 'user@kpi.ua', 
        password: '$2b$10$ukUfAPqtBWQMvACUj59hw.ZCyAiEMLrnbSBBF.iwGsbCBo1aZZHBm', 
        role: 'resident' 
    },
    { 
        id: '1', 
        email: 'manager@kpi.ua', 
        password: '$2b$10$ukUfAPqtBWQMvACUj59hw.ZCyAiEMLrnbSBBF.iwGsbCBo1aZZHBm', 
        role: 'manager' 
    }
]; 

const meters = [
    { id: 101, userId: '1778600652646', reading: 154.2, date: '2026-04-12' },
    { id: 102, userId: '1778600652646', reading: 189.7, date: '2026-05-01' },
    { id: 103, userId: '1', reading: 45.0, date: '2026-05-12' }
]; 

const bills = [];
const refreshTokens = []; 

module.exports = { users, meters, bills, refreshTokens };
