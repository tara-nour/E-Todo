require('dotenv').config(); 
const express = require('express')
const mysql = require('mysql2/promise')
const app = express();
app.use(express.json());
//              cc cv ^^?
// ⠀⠀⠀⠀⠀⢀⣴⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣶⡄⠀⠀⠀⠀⠀
// ⠀⠀⠀⠀⢀⡿⣷⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣦⠄⠀⠀⠀
// ⠀⠀⠀⠀⢰⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⡆⠀⠀⠀
// ⠀⠀⠀⢠⣿⣇⢿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⣇⠀⠀⠀
// ⠀⠀⠀⠀⣻⣿⣿⣿⣿⡿⡿⣿⣿⣿⣿⣿⣿⣿⣿⣯⣟⣿⣿⣿⣿⣷⣭⠀⠀⠀
// ⠀⠀⠀⠀⣻⣿⠟⠛⠉⠁⠈⠉⠻⢿⣿⣿⣿⡟⠛⠂⠉⠁⠈⠉⠁⠻⣿⠀⠀⠀
// ⠀⠀⠀⠀⢾⠀⠀⣠⠄⠻⣆⠀⠈⠠⣻⣿⣟⠁⠀⠀⠲⠛⢦⡀⠀⠠⠁⠀⠀⠀
// ⠀⠀⠀⠀⢱⣄⡀⠘⠀⠸⠉⠀⠀⢰⣿⣷⣿⠂⢀⠀⠓⡀⠞⠀⢀⣀⠀⠀⠀⠀
// ⠀⠀⠀⠀⠠⣿⣷⣶⣶⣶⣾⣿⠀⠸⣿⣿⣿⣶⣿⣧⣴⣴⣶⣶⣿⡟⠀⠀⠀⠀
// ⠀⠀⠀⠀⠀⢿⣿⣿⣿⣿⣿⣏⠇⠄⣿⣿⣿⣿⣿⣿⣿⣿⣿⣟⣾⠁⠀⠀⠀⠀
// ⠀⠀⠀⠀⠀⢺⣿⣿⣿⣿⣟⡿⠂⠈⣿⣿⣿⣿⣿⣿⣿⣿⣿⣿⠑⠀⠀⠀⠀⠀
// ⠀⠀⠀⠀⠀⠈⣿⣿⣿⣿⣿⠀⠀⠈⠿⣿⣿⣿⣿⣿⣿⣿⣿⠁⠀⠀⠀⠀⠀⠀
// ⠀⠀⠀⠀⠀⠄⢻⣿⣿⣿⡗⠀⠀⠀⠀⠈⠀⢨⣿⣿⣿⣿⣿⠀⠀⠀⠀⠀⠀⠀
// ⠀⠀⠀⠀⠀⠀⡞⠷⠿⠿⠀⠀⠀⠀⢀⣘⣤⣿⣿⣿⣿⣿⡏⠀⠀⠀⠀⠀⠀⠀
// ⠀⠀⠀⠀⠀⠀⠼⠉⠀⠀⠀⠀⠀⠚⢻⠿⠟⠓⠛⠂⠉⠉⠁⠀⡁⠀⠀⠀⠀⠀
// ⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⣠⣼⠀⠀⠀⠀⠀⠀
// ⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢰⣿⡿⡀⠀⠀⠀⠀⠀
// ⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢠⢾⠻⠌⣄⡁⠀⠀⠀⠀⠀
// ⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⢠⣀⣀⣀⡠⡲⠞⡁⠈⡈⣿⠀⠀⠀⠀⠀⠀
// ⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠐⠘⠛⠻⢯⠟⠩⠀⠀⢠⣣⠈⠀⠀⠀⠀⠀⠀
// ⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⠀⡀⠄⠂⣰⣧⣾⠶⠀⠀⠀⠀⠀⠀⠀
//  Basiquement ce fichier server.js va émuler un serveur local tournant en boucle sur le port 8080 (choisit plus bas)
//  Et qui servira à recevoir nos requetes afin d'intéragir avec la base de données.
//  Ici connexion à la database de préférence en utilisant le package dotenv, pour l'instant dysfonctionnel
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
        `)

    } catch (err) {
        console.log("[!] Database init error :", err);
        process.exit(1);
    }
}

async function selectUser() {
    try {
        const [rows] = await pool.execute('SELECT * FROM user');
        return rows;
    } catch (err) {
        console.log("[!] Database error: ", err);
        throw err;
    }
}

app.get('/', (req, res) => {
    res.send('hello world');
});

async function addUser(email, password, name, firstname) {
    try {
        const [result] = await pool.execute(
            'INSERT INTO user (email, password, name, firstname) VALUES (?, ?, ?, ?)',
            [email, password, name, firstname]
        );
        return result;
    } catch (err) {
        console.log("[!] Database error: ", err);
        throw err;
    }
}

async function addTodo(userId, title, description, dueTime, status) {
    try {
        const [result] = await pool.execute(
            'INSERT INTO todo (title, description, due_time, status, user_id) VALUES (?, ?, ?, ?, ?)',
            [title, description || '', dueTime || null, status || 'not started', userId]
        );
        return result;
    } catch (err) {
        console.log("[!] Database error (addTodo):", err);
        throw err;
    }
}

app.post('/register', async (req, res) => {
    try {
        const {email, password, name, firstname} = req.body;
        const result = await addUser(email, password, name, firstname);
        res.json({
            success: true,
            userId: result.insertId,
            message: 'User registered successfully'
        });
    } catch (err) {
        res.status(500).json({ error: 'Failed to register user' });
    }
});

app.post('/todos', async (req, res) => {
    try {
        const { userId, title, description, dueTime, status } = req.body;

        if (!userId || !title) {
            return res.status(400).json({ error: 'Missing required fields (userId or title)' });
        }

        const result = await addTodo(userId, title, description, dueTime, status);

        res.json({
            success: true,
            todoId: result.insertId,
            message: 'Todo created successfully'
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to create todo' });
    }
});

app.get('/todos', async (req, res) => {
    try {
        const [rows] = await pool.execute('SELECT * FROM todo');
        res.json(rows);
    } catch (err) {
        res.status(500).json({ error: 'Failed to fetch todos' });
    }
});


app.get('/test', async (req, res) => {
    try {
        const users = await selectUser();
        res.json(users);
    } catch (err) {
        res.status(500).json({ error: 'Database error' });
    }
});


const PORT = 8080;
initDatabase().then(() => {
    app.listen(PORT, () => {
        console.log(`[*] Server running on http://localhost:${PORT}`);
    });
})