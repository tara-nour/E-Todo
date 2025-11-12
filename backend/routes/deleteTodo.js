const express = require('express');
const router = express.Router();
const getPool = require('../server');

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