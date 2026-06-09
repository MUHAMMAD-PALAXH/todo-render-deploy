const express = require('express');
const router = express.Router();
const Todo = require('../models/todo');

// create a new todo
router.post('/todos', async (req, res) => {
    try {
        const {title, description} = req.body;
        const newTodo = new Todo({
            title,
            description
        })
        await newTodo.save();
        res.status(201).json(newTodo);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// get all todos
router.get('/todos', async (req, res) => {
    try {
        const todos = await Todo.find();
        res.json(todos);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// update a todo
router.put('/todos/:id', async (req, res) => {
    try {
        const {id} = req.params;
        const {title, description, completed} = req.body;
        const updatedTodo = await Todo.findByIdAndUpdate(id, {
            title, 
            description,
            completed
        }, { new: true });
        res.json(updatedTodo);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// delete a todo
router.delete('/todos/:id', async (req, res) => {
    try {
        const {id} = req.params;
        await Todo.findByIdAndDelete(id);
        res.json({ message: 'Todo deleted successfully' });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
})

module.exports = router;