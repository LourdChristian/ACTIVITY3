import { Link } from "react-router-dom"

const Navbar = () => {
  return (
    <nav className="bg-indigo-900 text-white px-6 py-4 flex justify-between items-center shadow-md">
      <Link to="/" className="font-bold text-xl hover:text-indigo-300 transition">
        Task App
      </Link>
      <Link to="/all-task" className="hover:text-indigo-300 transition">
        All Tasks
      </Link>
    </nav>
  )
}

export default Navbar
