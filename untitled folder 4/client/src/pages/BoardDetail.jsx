import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import api from '../services/api';

export default function BoardDetail() {
    const { id } = useParams();
    const [todos, setTodos] = useState([]);
    const [newTodoTitle, setNewTodoTitle] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchTodos();
    }, [id]);

    const fetchTodos = async () => {
        try {
            const response = await api.get(`/todos/${id}`);
            setTodos(response.data);
        } catch (err) {
            console.error("Failed to fetch todos", err);
        } finally {
            setLoading(false);
        }
    };

    const handleCreateTodo = async (e) => {
        e.preventDefault();
        if (!newTodoTitle.trim()) return;

        try {
            const response = await api.post('/todos', {
                title: newTodoTitle,
                boardId: id,
                status: 'pending'
            });
            setTodos([...todos, response.data]);
            setNewTodoTitle('');
        } catch (err) {
            console.error("Failed to create todo", err);
        }
    };

    const handleUpdateStatus = async (todoId, newStatus) => {
        try {
            const response = await api.put(`/todos/${todoId}`, { status: newStatus });
            setTodos(todos.map(t => t._id === todoId ? response.data : t));
        } catch (err) {
            console.error("Failed to update status", err);
        }
    };

    const handleDeleteTodo = async (todoId) => {
        if (!window.confirm("Delete this task?")) return;
        try {
            await api.delete(`/todos/${todoId}`);
            setTodos(todos.filter(t => t._id !== todoId));
        } catch (err) {
            console.error("Failed to delete todo", err);
        }
    };

    const getTodosByStatus = (status) => todos.filter(t => t.status === status);

    if (loading) return <div>Loading...</div>;

    return (
        <div className="container">
            <header className="header">
                <Link to="/" className="back-link">← Back to Dashboard</Link>
                <h1>Board</h1>
            </header>

            <div className="board-content">
                <form onSubmit={handleCreateTodo} className="create-todo-form">
                    <input
                        type="text"
                        placeholder="Add a new task..."
                        value={newTodoTitle}
                        onChange={(e) => setNewTodoTitle(e.target.value)}
                    />
                    <button type="submit" className="btn-primary">Add Task</button>
                </form>

                <div className="kanban-board">
                    <Column title="To Do" status="pending" todos={getTodosByStatus('pending')} onStatusChange={handleUpdateStatus} onDelete={handleDeleteTodo} />
                    <Column title="In Progress" status="in-progress" todos={getTodosByStatus('in-progress')} onStatusChange={handleUpdateStatus} onDelete={handleDeleteTodo} />
                    <Column title="Done" status="done" todos={getTodosByStatus('done')} onStatusChange={handleUpdateStatus} onDelete={handleDeleteTodo} />
                </div>
            </div>
        </div>
    );
}

function Column({ title, status, todos, onStatusChange, onDelete }) {
    return (
        <div className="kanban-column">
            <h3>{title}</h3>
            <div className="todo-list">
                {todos.map(todo => (
                    <div key={todo._id} className="todo-card">
                        <div className="todo-content">
                            <p>{todo.title}</p>
                        </div>
                        <div className="todo-actions">
                            <select
                                value={todo.status}
                                onChange={(e) => onStatusChange(todo._id, e.target.value)}
                            >
                                <option value="pending">To Do</option>
                                <option value="in-progress">In Progress</option>
                                <option value="done">Done</option>
                            </select>
                            <button onClick={() => onDelete(todo._id)} className="btn-icon delete-btn">×</button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}
