const express = require('express');
const router = express.Router();

const getPool = require('../server');

async function addTodo(userId, title, description, dueTime, status) {
    try {
        const pool = getPool();
        const [result] = await pool.execute(
            'INSERT INTO todo(title, description, due_time, status, user_id) VALUES(?, ?, ?, ?, ?)',
            [title, description || '', dueTime || null, status || 'not started', userId]
        );
        return result;
    } catch (err) {
        console.error("[!] Database error (addTodo):", err);
        throw err;
    }
}

router.post('/', async (req, res) => {
    try {
        const { userId, title, description, dueTime, status } = req.body;

        // Validation
        if (!userId || !title || !dueTime) {
            return res.status(400).json({
                success: false,
                message: "Champs requis manquants : userId, title, ou dueTime."
            });
        }

        const result = await addTodo(userId, title, description, dueTime, status);

        res.json({
            success: true,
            todoId: result.insertId,
            message: 'Todo created successfully'
        });
    } catch (err) {
        res.status(500).json({ 
            success: false,
            message: 'Failed to create todo: ' + err.message 
        });
    }
});

router.get('/:id', async (req, res) => {
    try {
        const pool = getPool();
        const [rows] = await pool.execute('SELECT * FROM todo WHERE id = ?', [req.params.id]);

        if (rows.length === 0) {
            return res.status(404).json({ error: 'Todo not found' });
        }

        res.json(rows[0]);
    } catch (err) {
        res.status(500).json({ error: 'Failed to fetch todo' });
    }
});

router.delete('/:id', async (req, res) => {
    try {
        const pool = getPool();
        const [result] = await pool.execute('DELETE FROM todo WHERE id = ?', [req.params.id]);

        if (result.affectedRows === 0) {
            return res.status(404).json({ error: 'Todo not found' });
        }

        res.json({ success: true, message: 'Todo deleted successfully' });
    } catch (err) {
        res.status(500).json({ error: 'Failed to delete todo' });
    }
});

module.exports = router;