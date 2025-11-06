-- E-Todo Database Schema
-- Database name: etodo

-- Create the database
CREATE DATABASE IF NOT EXISTS etodo;
USE etodo;

-- User table: stores user information
CREATE TABLE IF NOT EXISTS user (
    id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    name VARCHAR(100) NOT NULL,
    firstname VARCHAR(100) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Todo table: stores todo items linked to users
CREATE TABLE IF NOT EXISTS todo (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    due_time DATETIME NOT NULL,
    status ENUM('not started', 'todo', 'in progress', 'done') DEFAULT 'not started',
    user_id INT NOT NULL,
    FOREIGN KEY (user_id) REFERENCES user(id) ON DELETE CASCADE
);

-- Indexes for better query performance
CREATE INDEX idx_user_email ON user(email);
CREATE INDEX idx_todo_user_id ON todo(user_id);
CREATE INDEX idx_todo_status ON todo(status);
CREATE INDEX idx_todo_due_time ON todo(due_time);
