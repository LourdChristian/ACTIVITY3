import { useParams, useNavigate } from "react-router-dom"

const TaskDetails = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const tasks = JSON.parse(localStorage.getItem("tasks")) || []
  const task = tasks.find((t) => t.id.toString() === id)

  if (!task) {
    return (
      <div className="max-w-2xl mx-auto mt-16 px-4 text-center">
        <p className="text-red-500 text-lg">Task not found.</p>
        <button
          onClick={() => navigate("/all-task")}
          className="mt-4 px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-500"
        >
          Back to All Tasks
        </button>
      </div>
    )
  }

  return (
    <div className="max-w-3xl mx-auto mt-16 px-4">
      <h1 className="text-3xl font-bold text-gray-100 mb-4">{task.title}</h1>
      <p className="text-gray-300 mb-6">
        Due: {new Date(task.dueDate).toLocaleDateString()}
      </p>

      <div className="bg-gray-800 p-6 rounded-lg shadow-md max-h-[60vh] overflow-auto">
        <p className="text-gray-100 whitespace-pre-wrap">{task.details}</p>
      </div>

      <div className="mt-6">
        <button
          onClick={() => navigate("/all-task")}
          className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-500"
        >
          Back to All Tasks
        </button>
      </div>
    </div>
  )
}

export default TaskDetails
