import React from 'react'

import {useTodos} from '../../Contexts/TodoContext'

const AddTodo = () => {
    const [text, setText] = useState('')
    const {addTodo} = useTodos()

    const submitHandler = (e) => {
        e.preventDefault()
      if (!text.trim()) return
      addTodo(text)
      setText('')
    }

    return (
        <form onSubmit={submitHandler} className='flex flex-row justify-between'>
            <input type="text" value={text} placeholder='Type here...' 
            onChange={ (e) => { setText(e.target.value)}}></input>
            <button type='submit'>Add todo</button>
 </form>
  )
}

export default AddTodo  