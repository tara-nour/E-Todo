const express                       = require('express');
const router                        = express.Router();
const { getPool, generateToken }    = require('../../server');
const bcrypt                        = require('bcryptjs')

router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        console.log('[*] Requête login reçue:', req.body);

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: 'Email et mot de passe requis'
            });
        }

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

        // a suppr
        console.error('=== DEBUG LOGIN ===');
        console.error('Password clair:', password);
        console.error('Password BDD:', user.password);
        console.error('Type password:', typeof password);
        console.error('Type hash:', typeof user.password);
        const isPasswordValid = await bcrypt.compare(password, user.password);
        console.error('Resultat comparaison:', isPasswordValid);
        console.error('===================');

        if (!isPasswordValid) {
            return res.status(401).json({
                success: false,
                message: 'Email ou mot de passe incorrect',
                // debug: à supprimer avant prod lol
                debug: {
                    passwordLength: password?.length,
                    hashLength: user.password?.length,
                    hashStartsWith: user.password?.substring(0, 7),
                    isPasswordValid: isPasswordValid
                }
            });
        }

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
            },
            // debug à suppr en prod lol
            debug: {
                passwordLength: password?.length,
                hashLength: user.password?.length,
                hashStartsWith: user.password?.substring(0, 7),
                isPasswordValid: isPasswordValid
            }
        });

    } catch (err) {
        console.error('[!] Login error:', err);
        return res.status(500).json({
            success: false,
            message: 'Erreur serveur lors de la connexion'
        });
    }
});

module.exports = router;