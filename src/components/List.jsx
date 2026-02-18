import { Circle, Pencil, Trash } from 'lucide-react'
import React from 'react'

const List = (props) => {
  return (
    <div className="flex items-center justify-between bg-gray-50 border border-gray-200 rounded-lg px-4 py-2 shadow-sm">

      <div className="flex items-center gap-3 flex-1">
        <button
          onClick={() => props.taskupdate(props.index)}
          className="text-gray-500 hover:text-green-600 transition"
        >
          <Circle className="w-5 h-5" />
        </button>

        <p className="text-gray-800">{props.value}</p>
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={() => props.edittask(props.index)}
          className="text-gray-500 hover:text-blue-600 transition"
        >
          <Pencil className="w-5 h-5" />
        </button>

        <button
          onClick={() => props.deleteTask(props.index)}
          className="text-gray-500 hover:text-red-600 transition"
        >
          <Trash className="w-5 h-5" />
        </button>
      </div>

    </div>
  )
}

export default List