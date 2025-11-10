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