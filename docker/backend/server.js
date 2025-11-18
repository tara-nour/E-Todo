require('dotenv').config(); 
const express = require('express');
const cors = require('cors');
const mysql = require('mysql2/promise');

const app = express();
app.use(cors({
    origin: ["http://localhost:8080"],
    methods: ["GET,POST,PUT,DELETE"],
    credentials: true}));





app.use(express.json());

const dbConfig = {
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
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
    const registerRoutes = require('./routes/auth/register');
    const loginRoutes = require('./routes/auth/login');

    app.use('/api/auth', registerRoutes);
    app.use('/api/auth', loginRoutes);

    const getTodoRoutes = require('./routes/todos/getTodo');
    const postTodoRoutes = require('./routes/todos/Posttodo');
    const deleteTodoRoutes = require('./routes/todos/deleteTodo'); 

    app.use('/api/todos', getTodoRoutes);
    app.use('/api/todos', postTodoRoutes);
    app.use('/api/todos', deleteTodoRoutes);

    const userRoutes=require('./routes/users/user');
    const userTodoRoutes=require('./routes/users/usertodo');
    const userUpdateRoutes= require('./routes/users/userupdate');
    const userDeleteRoutes=require('./routes/users/userdelete');


    app.use('/api/users', userRoutes);
    app.use('/api/users', userTodoRoutes);
    app.use('/api/users', userUpdateRoutes);
    app.use('/api/users', userDeleteRoutes);

    app.listen(PORT, '0.0.0.0', () => {
        console.log(`[*] Server running on http://localhost:${PORT}`);
        console.log('[*] Routes chargées : /api/auth/register, /api/auth/login, /api/todos');
    });
});
