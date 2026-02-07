import { Link, useNavigate } from "react-router-dom"

const AllTasks = () => {
  const tasks = JSON.parse(localStorage.getItem("tasks")) || []
  const navigate = useNavigate()

  const handleDelete = (id) => {
    if (!window.confirm("Are you sure you want to delete this task?")) return
    const filtered = tasks.filter((t) => t.id !== id)
    localStorage.setItem("tasks", JSON.stringify(filtered))
    navigate(0)
  }

  return (
    <div className="max-w-4xl mx-auto mt-16 px-4">
      <h1 className="text-3xl font-bold text-gray-100 text-center mb-8">
        All Tasks
      </h1>

      {tasks.length === 0 ? (
        <p className="text-center text-gray-300 text-lg">No tasks available.</p>
      ) : (
        <ul className="space-y-6">
          {tasks.map(({ id, title, dueDate }) => (
            <li
              key={id}
              className="bg-gray-800 shadow-md rounded-lg p-6 flex flex-col md:flex-row justify-between items-start md:items-center transition hover:shadow-xl"
            >
              <div className="flex-1 mb-4 md:mb-0">
                <Link
                  to={`/all-task/${id}`}
                  className="text-xl font-semibold text-gray-100 hover:text-indigo-400 hover:underline"
                >
                  {title}
                </Link>
                <p className="text-gray-300 text-sm mt-1">
                  Due: {new Date(dueDate).toLocaleDateString()}
                </p>
              </div>

              <div className="flex gap-4 text-xl">
                <Link
                  to={`/edit/${id}`}
                  title="Edit Task"
                  className="px-3 py-1 bg-indigo-600 text-white rounded hover:bg-indigo-500 transition"
                >
                  ✏️
                </Link>
                <button
                  onClick={() => handleDelete(id)}
                  title="Delete Task"
                  className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-500 transition"
                >
                  🗑️
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default AllTasks
