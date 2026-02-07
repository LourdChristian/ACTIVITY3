import { useParams, useNavigate } from "react-router-dom"
import { useState, useEffect } from "react"

const EditTask = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [title, setTitle] = useState("")
  const [details, setDetails] = useState("")
  const [dueDate, setDueDate] = useState("")

  useEffect(() => {
    const tasks = JSON.parse(localStorage.getItem("tasks")) || []
    const task = tasks.find((t) => t.id.toString() === id)
    if (!task) {
      alert("Task not found")
      navigate("/all-task")
      return
    }
    setTitle(task.title)
    setDetails(task.details)
    setDueDate(task.dueDate)
  }, [id, navigate])

  const handleUpdate = (e) => {
    e.preventDefault()
    if (!title.trim() || !dueDate) {
      alert("Title and Due Date are required!")
      return
    }

    const tasks = JSON.parse(localStorage.getItem("tasks")) || []
    const updatedTasks = tasks.map((t) =>
      t.id.toString() === id ? { ...t, title, details, dueDate } : t
    )
    localStorage.setItem("tasks", JSON.stringify(updatedTasks))
    navigate("/all-task")
  }

  return (
    <div className="max-w-3xl mx-auto mt-16 px-4">
      <h1 className="text-3xl font-bold text-gray-100 mb-8 text-center">
        Edit Task
      </h1>

      <form
        onSubmit={handleUpdate}
        className="bg-gray-800 p-6 rounded-lg shadow-md space-y-6"
      >
        <div>
          <label className="block text-gray-100 font-semibold mb-2">Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full p-3 border border-gray-600 rounded focus:outline-none focus:ring-2 focus:ring-indigo-400 bg-gray-700 text-gray-100"
          />
        </div>

        <div>
          <label className="block text-gray-100 font-semibold mb-2">Details</label>
          <textarea
            value={details}
            onChange={(e) => setDetails(e.target.value)}
            className="w-full p-3 border border-gray-600 rounded focus:outline-none focus:ring-2 focus:ring-indigo-400 resize-none max-h-60 overflow-auto bg-gray-700 text-gray-100"
            rows={4}
          />
        </div>

        <div>
          <label className="block text-gray-100 font-semibold mb-2">Due Date</label>
          <input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            className="w-full p-3 border border-gray-600 rounded focus:outline-none focus:ring-2 focus:ring-indigo-400 bg-gray-700 text-gray-100"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-indigo-600 text-white py-3 rounded-lg hover:bg-indigo-500 transition"
        >
          Update Task
        </button>
      </form>
    </div>
  )
}

export default EditTask
