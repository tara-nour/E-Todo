const express = require('express');
const router = express.Router();
const getPool = require('../server');

async function editTodo(userId, title, description, dueTime, status) {
    try {
        const pool = getPool();
        
    }
}