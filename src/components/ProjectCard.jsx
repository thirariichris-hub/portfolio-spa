function ProjectCard({ project, onDelete }) {
  return (
    <div className="flex items-center bg-white rounded-lg shadow p-3 mb-3 hover:shadow-lg w-full max-w-md mx-auto">
      <div className="flex-shrink-0 w-24 h-24 border border-gray-300 rounded overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="flex-1 ml-4">
        <h3 className="text-sm font-semibold text-gray-800">{project.title}</h3>
        <p className="text-xs text-gray-500">{project.description}</p>
      </div>

      {onDelete && (
        <button
          onClick={() => onDelete(project.id)}
          className="ml-2 text-red-500 text-xs font-bold hover:text-red-600 flex-shrink-0"
        >
          Delete
        </button>
      )}
    </div>
  );
}
export default ProjectCard;