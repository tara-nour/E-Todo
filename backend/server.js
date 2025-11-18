// require('dotenv').config();
const path = require('path');
const dotenv = require('dotenv').config({path: path.join(__dirname, '.env')})
const express       = require('express');
const cors          = require('cors');
const mysql         = require('mysql2/promise');
const jwt           = require('jsonwebtoken');
const bcrypt        = require('bcryptjs');
const app           = express();

app.use(cors());
app.use(express.json());

const dbConfig = {
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DATABASE
};

function generateToken(user) {
    return jwt.sign(
        { 
            id: user.id, 
            email: user.email
        },
        process.env.JWT_SECRET,
        { 
            expiresIn: process.env.JWT_EXPIRES_IN
        }
    );
}

/*
 * Fonction asynchrone se connectant à la db et créant la ou les tables nécessaires au bon déroulement du projet
 */
let pool;
async function initDatabase() {
    try {
        pool = mysql.createPool(dbConfig); // L'équivalent de createConnection en plus moderne 
        console.log("[*] Db connected successfully!");
        // console.log(dotenv);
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
module.exports = { getPool, generateToken };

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
    res.send('Its database here');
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

    const getTodoRoutes = require('./routes/tasks/getTask');
    const postTodoRoutes = require('./routes/tasks/postTask');
    const deleteTodoRoutes = require('./routes/tasks/deleteTask'); 

    app.use('/api/todos', getTodoRoutes);
    app.use('/api/todos', postTodoRoutes);
    app.use('/api/todos', deleteTodoRoutes);

    const userRoutes=require('./routes/users/getUser');
    const userTodoRoutes=require('./routes/users/getUserTasks');
    const userUpdateRoutes= require('./routes/users/updateUser');
    const userDeleteRoutes=require('./routes/users/deleteUser');

    app.use('/api/users', userRoutes);
    app.use('/api/users', userTodoRoutes);
    app.use('/api/users', userUpdateRoutes);
    app.use('/api/users', userDeleteRoutes);

    app.listen(PORT, () => {
        console.log(`[*] Server running on http://localhost:${PORT}`);
        console.log('[*] Routes chargées : /api/auth/register, /api/auth/login, /api/todos');
    });
});
