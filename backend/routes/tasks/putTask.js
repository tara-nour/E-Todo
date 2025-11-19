const express = require('express');
const router = express.Router();
const { getPool } = require('../../server'); 
const { authenticateToken } = require('../../middlewares/auth');

async function editTodo(id, title, description, dueTime, status) {
    try {
        const pool = getPool();
        const [result] = await pool.execute(
            'UPDATE todo SET title = ?, description = ?, due_time = ?, status = ? WHERE id = ?',
            [title, description, dueTime, status, id]
        );
        return result;
    } catch (err) {
        console.error(err);
        throw err;
    }
}


router.put('/:id', authenticateToken, async (req, res) => {
    const id = Number(req.params.id);
    const { title, description, dueTime, status } = req.body;

    if (!title && !description && !dueTime && !status) {
        return res.status(400).json({ error: 'No fields to update' });
    }

    try {
        const result = await editTodo(id, title, description, dueTime, status);

        if (result.affectedRows === 0) {
            return res.status(404).json({ error: 'Todo not found' });
        }

        res.json({ message: 'Todo updated successfully' });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to update todo' });
    }
});

module.exports = router;
