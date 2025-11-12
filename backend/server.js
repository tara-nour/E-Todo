require('dotenv').config(); 
const express = require('express');
const cors = require('cors');
const mysql = require('mysql2/promise');

const app = express();
app.use(cors());
app.use(express.json());

const dbConfig = {
    host: 'localhost',
    user: 'etodo_user',
    password: 'test',
    database: 'etodo'
};

/*
 * Fonction asynchrone se connectant à la db et créant la ou les tables nécessaires au bon déroulement du projet
 */
let pool;
async function initDatabase() {
    try {
        pool = mysql.createPool(dbConfig); // L'équivalent de createConnection en plus moderne 
        console.log("[*] Db connected successfully!");

        await pool.execute(`
            CREATE TABLE IF NOT EXISTS user (
                id INT AUTO_INCREMENT PRIMARY KEY,
                email VARCHAR(255) NOT NULL UNIQUE,
                password VARCHAR(255) NOT NULL,
                name VARCHAR(100) NOT NULL,
                firstname VARCHAR(100) NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            );
        `);

        await pool.execute(`
            CREATE TABLE IF NOT EXISTS todo (
                id INT AUTO_INCREMENT PRIMARY KEY,
                title VARCHAR(255) NOT NULL,
                description TEXT,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                due_time DATETIME NULL,
                status ENUM('not started', 'todo', 'in progress', 'done') DEFAULT 'not started',
                user_id INT NOT NULL,
                FOREIGN KEY (user_id) REFERENCES user(id) ON DELETE CASCADE
            );
        `);

    } catch (err) {
        console.log("[!] Database init error :", err);
        process.exit(1);
    }
}

function getPool() {
    return pool;
}
module.exports = { getPool };



async function selectUser() {
    try {
        const [rows] = await pool.execute('SELECT * FROM user');
        return rows;
    } catch (err) {
        console.log("[!] Database error: ", err);
        throw err;
    }
}

// route de base
app.get('/', (req, res) => {
    res.send('hello world');
});

//  test 
app.get('/test', async (req, res) => {
    try {
        const users = await selectUser();
        res.json(users);
    } catch (err) {
        res.status(500).json({ error: 'Database error' });
    }
});



const PORT = 3000;
initDatabase().then(() => {
    const authRoutes = require('./routes/register');
    const loginRoutes = require('./routes/login');
    const getTodoRoutes = require('./routes/getTodo');
    const postTodoRoutes = require('./routes/Posttodo');
    const deleteTodoRoutes = require('./routes/deleteTodo'); 
    const userRoutes=require('./routes/user');
    const userTodoRoutes=require('./routes/usertodo');
    const userUpdateRoutes= require('./routes/userupdate');
    const userDeleteRoutes=require('./routes/userdelete');

    app.use('/api/register', authRoutes);
    app.use('/api/auth', loginRoutes);
    app.use('/api/todos', getTodoRoutes);
    app.use('/api/todos', postTodoRoutes);
    app.use('/api/todos', deleteTodoRoutes);
    app.use('/api/user', userRoutes);
    app.use('/api/usertodo', userTodoRoutes);
    app.use('/api/userupdate', userUpdateRoutes);
    app.use('/api/userdelete', userDeleteRoutes);

    app.listen(PORT, () => {
        console.log(`[*] Server running on http://localhost:${PORT}`);
        console.log('[*] Routes chargées : /api/auth/register, /api/auth/login, /api/todos');
    });
});
