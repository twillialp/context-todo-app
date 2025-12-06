import React from 'react'
import {useTodos} from '../src/Contexts/TodoContext'

const TodoList = () => {
  const [todos, toggleTodo] = useTodos()
  return ( 
    <div className = "mt-4">
        {todos.map((todo, index) => (
            <div key = {index}>
                <input type='checkbox' checked={todo.completed} onChange={() => toggleTodo(index)}/>
                <span>{todo.text}</span>
                <label>{todo.completedAt}</label>
            </div>
        ))}
    </div>
  )
}

export default TodoList
    