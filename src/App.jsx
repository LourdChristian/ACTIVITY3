import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom"
import AllTasks from "./pages/AllTasks.jsx"
import AddTask from "./pages/AddTask.jsx"
import EditTask from "./pages/EditTask.jsx"
import TaskDetails from "./pages/TaskDetails.jsx"

const App = () => {
  return (
    <div className="min-h-screen bg-gray-900">
      <Router>
        <nav className="bg-gray-800 text-gray-100 px-6 py-4 flex justify-between items-center shadow-md">
          <Link to="/" className="font-bold text-xl hover:text-indigo-400 transition">
            Task App
          </Link>
          <Link to="/all-task" className="hover:text-indigo-400 transition">
            All Tasks
          </Link>
        </nav>

        <Routes>
          <Route path="/" element={<AddTask />} />
          <Route path="/all-task" element={<AllTasks />} />
          <Route path="/all-task/:id" element={<TaskDetails />} />
          <Route path="/edit/:id" element={<EditTask />} />
        </Routes>
      </Router>
    </div>
  )
}

export default App
