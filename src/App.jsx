import React, { useState } from 'react'
import { Circle, ListTodo, Plus, Trash } from 'lucide-react'
import './App.css'

const App = () => {

  const [tasklist , settasklist] = useState([])
  const [task,settask] = useState('')

  const Addtask = ()=>{
    if (!task.trim()) return
    settasklist([...tasklist , {value:task, completed:false}]) 
    settask('')
  }

  const deleteTaks = (index) =>{
    const updated = tasklist.filter((_,i) => i !== index)
    settasklist(updated)
  }

  const toggleTask = (index) => {
    settasklist(prev =>
      prev.map((item, i) =>
        i === index
          ? { ...item, completed: !item.completed }
          : item
      )
    )
  }

  const completedCount = tasklist.filter(t => t.completed).length

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center py-10">
      <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-6">

        <h1 className="text-2xl font-bold flex items-center gap-2 mb-6">
          My Todo List <ListTodo />
        </h1>

        <div className="flex justify-between mb-4 text-sm text-gray-600">
          <span>Total: {tasklist.length}</span>
          <span>Completed: {completedCount}</span>
        </div>

        <div className="flex gap-2 mb-6">
          <input 
            type='text'
            placeholder='Enter Your Task'
            value={task}
            onChange={(e)=>settask(e.target.value)}
            className="flex-1 border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />
          <button 
            onClick={Addtask}
            className="bg-blue-600 text-white px-4 rounded-lg hover:bg-blue-700 transition"
          >
            <Plus />
          </button>
        </div>

        {tasklist.length === 0 && (
          <p className="text-center text-gray-400">No tasks available</p>
        )}

        <div className="space-y-3">
          {tasklist.map((elem, idx) => (
            <div 
              key={idx}
              className="flex items-center justify-between bg-gray-50 px-4 py-2 rounded-lg shadow-sm"
            >
              <div className="flex items-center gap-3">
                <Circle
                  onClick={() => toggleTask(idx)}
                  className={`cursor-pointer w-5 h-5 ${
                    elem.completed 
                      ? "text-green-500 fill-green-500" 
                      : "text-gray-400"
                  }`}
                />

                <span
                  className={`${
                    elem.completed 
                      ? "line-through text-gray-400" 
                      : "text-gray-800"
                  }`}
                >
                  {elem.value}
                </span>
              </div>

              <Trash
                onClick={() => deleteTaks(idx)}
                className="w-5 h-5 text-red-400 hover:text-red-600 cursor-pointer transition"
              />
            </div>
          ))}
        </div>

      </div>
    </div>
  )
}

export default App