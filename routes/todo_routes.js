const express = require('express');
const router = express.Router();
const Todo = require('../models/todo');
const TodoList = require('../models/todo_list');  // we'll create this model next

// ==================== LIST (Folder) ROUTES ====================

// Create new List/Folder
router.post('/lists', async (req, res) => {
    try {
        const { title } = req.body;
        const newList = new TodoList({ title });
        await newList.save();
        res.status(201).json(newList);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Get all Lists/Folders
router.get('/lists', async (req, res) => {
    try {
        const lists = await TodoList.find().sort({ createdAt: -1 });
        res.json(lists);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Delete a List (and optionally its todos)
router.delete('/lists/:id', async (req, res) => {
    try {
        const listId = req.params.id;
        await Todo.deleteMany({ listId });        // delete all todos in this list
        await TodoList.findByIdAndDelete(listId);
        res.json({ message: 'List deleted successfully' });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// ==================== TODO ROUTES ====================

// Create new Todo (inside a specific list)
router.post('/todos', async (req, res) => {
    try {
        const { title, description, listId } = req.body;
        if (!listId) return res.status(400).json({ message: "listId is required" });

        const newTodo = new Todo({
            title,
            description,
            listId
        });
        await newTodo.save();
        res.status(201).json(newTodo);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Get all Todos of a specific List
router.get('/lists/:listId/todos', async (req, res) => {
    try {
        const todos = await Todo.find({ listId: req.params.listId }).sort({ createdAt: -1 });
        res.json(todos);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Update Todo
router.put('/todos/:id', async (req, res) => {
    try {
        const { title, description, completed } = req.body;
        const updatedTodo = await Todo.findByIdAndUpdate(
            req.params.id,
            { title, description, completed },
            { new: true }
        );
        res.json(updatedTodo);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// Delete single Todo
router.delete('/todos/:id', async (req, res) => {
    try {
        await Todo.findByIdAndDelete(req.params.id);
        res.json({ message: 'Todo deleted successfully' });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

module.exports = router;