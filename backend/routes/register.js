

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
