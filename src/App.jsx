import { useState } from "react";
import { MdOutlineEdit, MdOutlineAddCircle } from "react-icons/md";
import { RiDeleteBin6Line } from "react-icons/ri";
import { CiDark } from "react-icons/ci";

const App = () => {
  const [showForm, setShowForm] = useState(false);
  const [task, setTask] = useState("");

  const handleAddTask = (e) => {
    e.preventDefault();
    if (!task.trim()) return;
    console.log("New Task:", task); // later we can push into state list
    setTask("");
    setShowForm(false);
  };

  return (
    <div className="flex flex-col justify-center items-center min-h-screen w-screen bg-gray-100 p-4">
      <div className="w-full max-w-2xl bg-white shadow-lg rounded-2xl p-6">
        
        {/* Header */}
        <h2 className="text-2xl font-semibold text-purple-700 mb-4 text-center">
          TODO LIST
        </h2>

        {/* Search & Filter */}
        <div className="flex gap-2 mb-4">
          <input
            type="text"
            placeholder="Search tasks..."
            className="flex-1 px-3 py-2 border-2 border-purple-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
          <select
            id="Todo"
            className="bg-purple-700 rounded-lg px-2 text-white text-sm"
          >
            <option value="All">All</option>
            <option value="Completed">Completed</option>
            <option value="pending">Pending</option>
          </select>
          <button className="p-2 bg-purple-700 rounded-lg text-white hover:bg-purple-800 transition">
            <CiDark size={20} />
          </button>
        </div>

        {/* Todo Item */}
        <div className="bg-gray-50 p-3 rounded-lg shadow-sm mb-3">
          <div className="flex justify-between items-start">
            <div className="flex gap-2 items-center">
              <input
                type="checkbox"
                className="h-5 w-5 accent-purple-700 cursor-pointer"
              />
              <p className="font-medium text-gray-700">NOTE #1</p>
            </div>
            <div className="flex gap-3 text-gray-500">
              <MdOutlineEdit className="cursor-pointer hover:text-purple-600" />
              <RiDeleteBin6Line className="cursor-pointer hover:text-red-600" />
            </div>
          </div>
        </div>

        {/* Add Button */}
        <div className="flex justify-end mt-4">
          <MdOutlineAddCircle
            className="h-14 w-14 text-purple-700 cursor-pointer hover:scale-110 transition"
            onClick={() => setShowForm((prev) => !prev)}
          />
        </div>

        {/* Form to Add New Task */}
        {showForm && (
          <form
            onSubmit={handleAddTask}
            className="mt-4 flex gap-2 items-center"
          >
            <input
              type="text"
              value={task}
              onChange={(e) => setTask(e.target.value)}
              placeholder="Enter new task..."
              className="flex-1 px-3 py-2 border-2 border-purple-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
            <button
              type="submit"
              className="px-4 py-2 bg-purple-700 text-white rounded-lg hover:bg-purple-800 transition"
            >
              Add
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default App;
