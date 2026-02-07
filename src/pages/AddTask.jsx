import { useState } from "react"
import { useNavigate } from "react-router-dom"

const AddTask = () => {
  const navigate = useNavigate()
  const [title, setTitle] = useState("")
  const [details, setDetails] = useState("")
  const [dueDate, setDueDate] = useState("")

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!title.trim() || !dueDate) {
      alert("Title and Due Date are required!")
      return
    }

    const tasks = JSON.parse(localStorage.getItem("tasks")) || []
    const newTask = {
      id: Date.now(),
      title,
      details,
      dueDate,
    }

    tasks.push(newTask)
    localStorage.setItem("tasks", JSON.stringify(tasks))
    navigate("/all-task")
  }

  return (
    <div className="max-w-3xl mx-auto mt-16 px-4">
      <h1 className="text-3xl font-bold text-gray-100 text-center mb-8">
        Create New Task
      </h1>

      <form className="bg-gray-800 p-6 rounded-lg shadow-md space-y-6" onSubmit={handleSubmit}>
        <div>
          <label className="block text-gray-200 font-semibold mb-2">Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter task title"
            className="w-full p-3 bg-gray-700 text-gray-100 border border-gray-600 rounded focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
        </div>

        <div>
          <label className="block text-gray-200 font-semibold mb-2">Details</label>
          <textarea
            value={details}
            onChange={(e) => setDetails(e.target.value)}
            placeholder="Enter task details"
            className="w-full p-3 bg-gray-700 text-gray-100 border border-gray-600 rounded focus:outline-none focus:ring-2 focus:ring-indigo-400 resize-none max-h-60 overflow-auto"
            rows={4}
          />
        </div>

        <div>
          <label className="block text-gray-200 font-semibold mb-2">Due Date</label>
          <input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            className="w-full p-3 bg-gray-700 text-gray-100 border border-gray-600 rounded focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-indigo-600 text-white py-3 rounded-lg hover:bg-indigo-500 transition"
        >
          Create Task
        </button>
      </form>
    </div>
  )
}

export default AddTask
