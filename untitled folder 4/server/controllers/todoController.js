const Todo = require('../models/Todo');
const Board = require('../models/Board');

exports.getTodos = async (req, res) => {
    try {
        const { boardId } = req.params;
        // Verify board belongs to user
        const board = await Board.findOne({ _id: boardId, userId: req.user.uid });
        if (!board) return res.status(404).json({ message: 'Board not found' });

        const todos = await Todo.find({ boardId });
        res.json(todos);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.createTodo = async (req, res) => {
    try {
        const { title, description, boardId, priority, dueDate } = req.body;

        // Verify board ownership
        const board = await Board.findOne({ _id: boardId, userId: req.user.uid });
        if (!board) return res.status(404).json({ message: 'Board not found' });

        const newTodo = new Todo({
            title,
            description,
            boardId,
            priority,
            dueDate
        });
        const savedTodo = await newTodo.save();
        res.status(201).json(savedTodo);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

exports.updateTodo = async (req, res) => {
    try {
        const { id } = req.params;
        const updates = req.body;

        // We need to verify ownership via board, but for efficiency we might trust the ID if we check board first.
        // However, robust way: find todo, check its board, check board's userId.
        const todo = await Todo.findById(id);
        if (!todo) return res.status(404).json({ message: 'Todo not found' });

        const board = await Board.findOne({ _id: todo.boardId, userId: req.user.uid });
        if (!board) return res.status(403).json({ message: 'Unauthorized' });

        const updatedTodo = await Todo.findByIdAndUpdate(id, updates, { new: true });
        res.json(updatedTodo);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

exports.deleteTodo = async (req, res) => {
    try {
        const { id } = req.params;
        const todo = await Todo.findById(id);
        if (!todo) return res.status(404).json({ message: 'Todo not found' });

        const board = await Board.findOne({ _id: todo.boardId, userId: req.user.uid });
        if (!board) return res.status(403).json({ message: 'Unauthorized' });

        await Todo.findByIdAndDelete(id);
        res.json({ message: 'Todo deleted' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
