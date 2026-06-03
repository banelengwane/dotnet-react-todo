import { useEffect, useState } from 'react';
import './App.css';

const API_URL = 'http://localhost:5167/api/todo';

function App() {
  const [todos, setTodos] = useState([]);
  const [newTodo, setNewTodo] = useState('');

  //fetch todos on component mount
  useEffect(() => {
    fetch(API_URL)
      .then(res => res.json())
      .then(data => setTodos(data))
      .catch(err => console.error("Error fetching data:", err))
  }, []);

  // adding a new todo
  const handleAddTodo = (e) => {
    e.preventDefault();
    if(!newTodo.trim()) return;

    fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json'},
      body: JSON.stringify({ title: newTodo, isCompleted: false})
    })
    .then(res => res.json())
    .then(data => {
      setTodos([...todos, data])
      setNewTodo('')
    });
  };

  // delete a todo
  const handleDelete = (id) => {
    fetch(`${API_URL}/${id}`, { method: 'DELETE' })
      .then(() => {
        setTodos(todos.filter(todo => todo.id !== id));
      });
  };

  return(
    <div className="app-container">
      <h1>Full-Stack Task Manager</h1>

      <form onSubmit={handleAddTodo}>
        <input 
          type='text'
          placeholder='Add a new task...'
          value={newTodo}
          onChange={(e) => setNewTodo(e.target.value)}
        />
        <button type='submit'>Add Task</button>
      </form>

      <ul>
        {todos.map(todo => (
          <li key={todo.id}>
            <span>{todo.title}</span>
            <button onClick={() => handleDelete(todo.id)} className='delete-btn'>x</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;