import { useState } from "react";

// --- App Component ---
function App() {
  const [projects, setProjects] = useState([
    {
      id: 1,
      title: "Personal Portfolio Website",
      description: "A fully responsive portfolio website built with React and Tailwind.",
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=200&q=80",
    },
    {
      id: 2,
      title: "E-commerce Store UI",
      description: "A modern, clean UI for an e-commerce store using React and CSS Grid.",
      image: "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=200&q=80",
    },
    {
      id: 3,
      title: "Task Management App",
      description: "A React app to create, update, and track tasks with local storage support.",
      image: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=200&q=80",
    },
  ]);

  const [searchTerm, setSearchTerm] = useState("");

  const addProject = (project) => {
    setProjects([...projects, { ...project, id: projects.length + 1 }]);
  };

  const deleteProject = (id) => {
    setProjects(projects.filter((p) => p.id !== id));
  };

  const filteredProjects = projects.filter((p) =>
    p.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center py-10 px-2">
      <div className="w-full max-w-md">
        {/* Title */}
        <h1 className="text-3xl font-bold text-center mb-6">
          Personal Project Showcase
        </h1>

        {/* Add Project Form */}
        <AddProjectForm addProject={addProject} />

        {/* Search */}
        <input
          type="text"
          placeholder="Search Projects"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full p-2 mb-4 border border-gray-300 rounded"
        />

        {/* Project List */}
        <div className="flex flex-col gap-3">
          {filteredProjects.length === 0 && (
            <p className="text-center text-gray-500">No projects found</p>
          )}
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onDelete={deleteProject}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

// --- Project Card Component ---
function ProjectCard({ project, onDelete }) {
  return (
    <div className="flex items-center bg-white rounded-lg shadow p-3 hover:shadow-lg w-full">
      {/* Fixed tiny thumbnail */}
      <div className="flex-shrink-0 w-20 h-20 border border-gray-300 rounded overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover block"
        />
      </div>

      {/* Text */}
      <div className="flex-1 ml-4 truncate">
        <h3 className="text-sm font-semibold text-gray-800 truncate">
          {project.title}
        </h3>
        <p className="text-xs text-gray-500 truncate">{project.description}</p>
      </div>

      {/* Delete button */}
      <button
        onClick={() => onDelete(project.id)}
        className="ml-2 text-red-500 font-bold hover:text-red-600 text-xs flex-shrink-0"
      >
        Delete
      </button>
    </div>
  );
}

// --- Add Project Form Component ---
function AddProjectForm({ addProject }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title || !description || !image) return;
    addProject({ title, description, image });
    setTitle("");
    setDescription("");
    setImage("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white p-4 rounded-lg shadow mb-4"
    >
      <h2 className="text-lg font-semibold mb-2">Add Project</h2>
      <input
        type="text"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full p-2 mb-2 border border-gray-300 rounded"
      />
      <input
        type="text"
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        className="w-full p-2 mb-2 border border-gray-300 rounded"
      />
      <input
        type="text"
        placeholder="Image URL"
        value={image}
        onChange={(e) => setImage(e.target.value)}
        className="w-full p-2 mb-2 border border-gray-300 rounded"
      />
      <button
        type="submit"
        className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
      >
        Add
      </button>
    </form>
  );
}

export default App;
