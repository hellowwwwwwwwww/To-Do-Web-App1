const Board = require('../models/Board');

exports.getBoards = async (req, res) => {
    try {
        const boards = await Board.find({ userId: req.user.uid }).sort({ createdAt: -1 });
        res.json(boards);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.createBoard = async (req, res) => {
    try {
        const { title } = req.body;
        const newBoard = new Board({
            title,
            userId: req.user.uid,
        });
        const savedBoard = await newBoard.save();
        res.status(201).json(savedBoard);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

exports.updateBoard = async (req, res) => {
    try {
        const { title } = req.body;
        const updatedBoard = await Board.findOneAndUpdate(
            { _id: req.params.id, userId: req.user.uid },
            { title },
            { new: true }
        );
        if (!updatedBoard) return res.status(404).json({ message: 'Board not found' });
        res.json(updatedBoard);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

exports.deleteBoard = async (req, res) => {
    try {
        const deletedBoard = await Board.findOneAndDelete({ _id: req.params.id, userId: req.user.uid });
        if (!deletedBoard) return res.status(404).json({ message: 'Board not found' });
        // TODO: Delete all todos in this board
        res.json({ message: 'Board deleted' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
