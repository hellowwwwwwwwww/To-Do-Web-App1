import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { useAuth } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';

export default function Dashboard() {
    const [boards, setBoards] = useState([]);
    const [newBoardTitle, setNewBoardTitle] = useState('');
    const { currentUser, logout } = useAuth();
    const [error, setError] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        fetchBoards();
    }, []);

    const fetchBoards = async () => {
        try {
            const response = await api.get('/boards');
            setBoards(response.data);
        } catch (err) {
            console.error("Error fetching boards", err);
            // fail silently or show error
        }
    };

    const handleCreateBoard = async (e) => {
        e.preventDefault();
        if (!newBoardTitle.trim()) return;

        try {
            const response = await api.post('/boards', { title: newBoardTitle });
            setBoards([response.data, ...boards]);
            setNewBoardTitle('');
        } catch (err) {
            setError('Failed to create board');
        }
    };

    const handleLogout = async () => {
        try {
            await logout();
            navigate('/login');
        } catch {
            setError('Failed to log out');
        }
    }

    const handleDeleteBoard = async (e, id) => {
        e.preventDefault(); // Prevent navigation
        if (!window.confirm("Are you sure you want to delete this board?")) return;
        try {
            await api.delete(`/boards/${id}`);
            setBoards(boards.filter(b => b._id !== id));
        } catch (err) {
            console.error("Error deleting board", err);
        }
    }

    return (
        <div className="container">
            <header className="header">
                <h1>TodoFlow</h1>
                <div className="user-info">
                    <span>{currentUser && currentUser.email}</span>
                    <button onClick={handleLogout} className="btn-secondary">Log Out</button>
                </div>
            </header>

            <div className="dashboard-content">
                <h2>My Boards</h2>

                {error && <div className="error-alert">{error}</div>}

                <form onSubmit={handleCreateBoard} className="create-board-form">
                    <input
                        type="text"
                        placeholder="New Board Title"
                        value={newBoardTitle}
                        onChange={(e) => setNewBoardTitle(e.target.value)}
                    />
                    <button type="submit" className="btn-primary">Create Board</button>
                </form>

                <div className="boards-grid">
                    {boards.map(board => (
                        <Link to={`/board/${board._id}`} key={board._id} className="board-card">
                            <h3>{board.title}</h3>
                            <button onClick={(e) => handleDeleteBoard(e, board._id)} className="btn-icon delete-btn">×</button>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
}
