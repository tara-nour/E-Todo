require('dotenv').config(); 
const express = require('express')
const mysql = require('mysql2/promise')
const app = express();
app.use(express.json());
const cors = require('cors');
app.use(cors());


const dbConfig = {
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
};


let pool;
//rajout de la connexion à la base
async function initDatabase() {
  try {
    pool = mysql.createPool(dbConfig); 
    console.log("[*] Connected to MySQL successfully!");
  } catch (err) {
    console.error("[!] Database init error:", err);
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

app.get('/test', async (req, res) => {
    try {
        const users = await selectUser();
        res.json(users);
    } catch (err) {
        res.status(500).json({ error: 'Database error' });
    }
});



app.post('/login', async (req, res) => {
    const { email, password } = req.body;

    try {

        const [rows] = await pool.execute('SELECT * FROM user WHERE email = ?', [email]);

        if (rows.length === 0) {
            return res.status(400).json({ success: false, message: 'Utilisateur non trouvé' });
        }

        const user = rows[0];


        const passwordMatch = password === user.password; // ou bcrypt.compare(password, user.password)
        if (!passwordMatch) {
            return res.status(400).json({ success: false, message: 'Mot de passe incorrect' });
        }

        // Si tout est ok
        res.json({ success: true, message: 'Connexion réussie', userId: user.id });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, message: 'Erreur serveur' });
    }
});

const PORT = 8080;
initDatabase().then(() => {
    app.listen(PORT, () => {
        console.log(`[*] Server running on http://localhost:${PORT}`);
    });
})