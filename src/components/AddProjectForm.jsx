import { useState } from "react";

function AddProjectForm({ addProject }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    addProject({ title, description });
    setTitle("");
    setDescription("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white shadow-md rounded-xl p-6 mb-8"
    >
      <h2 className="text-2xl font-semibold mb-4 text-gray-700">Add Project</h2>

      <label className="block text-gray-600 mb-2">Title</label>
      <input
        className="w-full border border-gray-300 rounded-lg p-3 mb-4 focus:ring-2 focus:ring-blue-400 focus:outline-none"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Enter project title"
        required
      />

      <label className="block text-gray-600 mb-2">Description</label>
      <textarea
        className="w-full border border-gray-300 rounded-lg p-3 mb-4 focus:ring-2 focus:ring-blue-400 focus:outline-none"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        placeholder="Enter project description"
        required
      />

      <button
        className="bg-blue-500 hover:bg-blue-600 text-white font-semibold px-6 py-2 rounded-lg transition"
        type="submit"
      >
        Add
      </button>
    </form>
  );
}

export default AddProjectForm;
