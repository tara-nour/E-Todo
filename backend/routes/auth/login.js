const express = require('express');
const router = express.Router();
const { getPool, generateToken } = require('../../server');

router.post('/login', async (req, res) => {
    try {
        console.log('[*] Requête login reçue:', req.body);
        
        const { email, password } = req.body;
   
        if (!email || !password) {
            return res.status(400).json({ 
                success: false,
                message: 'Email et mot de passe requis' 
            });
        }
 
        const { getPool } = require('../../server');
        const pool = getPool();

        const [rows] = await pool.execute(
            'SELECT * FROM user WHERE email = ?',
            [email]
        );
        
        if (rows.length === 0) {
            return res.status(401).json({ 
                success: false,
                message: 'Email ou mot de passe incorrect' 
            });
        }
        
        const user = rows[0];

        if (user.password !== password) {
            return res.status(401).json({
                success: false,
                message: 'Email ou mot de passe incorrect'
            });
        }

        // console.log('[!]', user);
        // console.log('[!] JWT_SECRET:', process.env.JWT_SECRET ? 'exists' : 'missing');

        const token = generateToken(user);
        console.log('[!] Generated token:', token);

        return res.json({
            success: true,
            userId: user.id,
            message: 'Connexion réussie',
            token: token,
            user: {
                id: user.id,
                email: user.email,
                firstname: user.firstname,
                name: user.name
            }
        });
        
    } catch (err) {
        console.error('[!] Login error:', err);
        return res.status(500).json({ 
            success: false,
            message: '[!] Erreur serveur: ' + err.message
        });
    }
});

module.exports = router;