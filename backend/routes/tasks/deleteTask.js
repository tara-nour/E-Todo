const express = require('express');
const router = express.Router();
const { getPool } = require('../../server'); 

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

router.get('/', async (req, res) => {
    try {
        const pool = getPool();
        const [rows] = await pool.execute('SELECT * FROM todo');
        res.json(rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to fetch todos' });
    }
});


module.exports = router;

