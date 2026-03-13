import React from 'react'

export default function App() {
  const [todos, setTodos] = React.useState([])
  const [filter, setFilter] = React.useState('all')
  
  function addTodo() {
    const input = document.querySelector('.input')
    const newTodo = input.value.trim()
    if (newTodo) {
      setTodos([...todos, { text: newTodo, completed: false }])
      input.value = ''
    }
  }

  function toggleTodo(index) {
    setTodos(todos.map((todo, i) => 
      i === index ? { ...todo, completed: !todo.completed } : todo
    ))
  }

  const filteredTodos = todos.filter(todo => {
    if (filter === 'pending') return !todo.completed
    if (filter === 'completed') return todo.completed
    return true
  })

  return (
    <div>
      <div className="Container">
        <h1>To-Do List</h1>
            <div className="header">
            
            <input type="text" className="input" placeholder="Type in Your To-Do to Add"/> 
            <button className="btn" onClick={addTodo}>Add</button>
        </div>
        
        <div className="status">
            <h4 className="all" onClick={() => setFilter('all')}>All</h4>
            <h4 className="pending" onClick={() => setFilter('pending')}>Pending</h4>
            <h4 className="completed" onClick={() => setFilter('completed')}>Completed</h4>
        </div>
        <div className="output">
          <div className="box">
            <ul className="todo-list">
              {filteredTodos.map((todo, index) => (
                <li
                  key={index}
                  className={`todo-item ${todo.completed ? 'completed' : ''}`}
                  onClick={() => toggleTodo(index)}
                >
                  <span>{todo.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

<div className="footer">
    <p>Built By @Harikrishnan</p></div>
</div>
    </div>
  )
}
