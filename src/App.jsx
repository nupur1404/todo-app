import { ListTodo } from 'lucide-react'
import React, { useState } from 'react'
import './App.css'

const App = () => {

  const [task, setTask] = useState([]) 
  const [taskdetail, setTaskdetail] = useState('')

  const Taskhandler = () => {
    if(taskdetail.trim() === '') return
    setTask([...task, taskdetail])
    setTaskdetail('')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-200 to-pink-200 flex items-center justify-center">
      
      <div className="bg-white shadow-2xl rounded-2xl p-8 w-[400px]">
        
        {/* Heading */}
        <h1 className="text-3xl font-bold text-center text-purple-600 flex items-center justify-center gap-2 mb-6">
          To Do App <ListTodo className="w-7 h-7" />
        </h1>

        {/* Input Section */}
        <div className="flex gap-3 mb-6">
          <input
            type="text"
            placeholder="Enter your task..."
            value={taskdetail}
            onChange={(e) => setTaskdetail(e.target.value)}
            className="flex-1 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-400"
          />
          <button
            onClick={Taskhandler}
            className="bg-purple-500 text-white px-4 py-2 rounded-lg hover:bg-purple-600 transition duration-200"
          >
            Add
          </button>
        </div>

        {/* Task List */}
        <ul className="space-y-3">
          {task.map((elem, index) => (
            <li 
              key={index}
              className="bg-purple-100 px-4 py-2 rounded-lg shadow flex justify-between items-center hover:bg-purple-200 transition"
            >
              {elem}
            </li>
          ))}
        </ul>

      </div>

    </div>
  )
}

export default App
