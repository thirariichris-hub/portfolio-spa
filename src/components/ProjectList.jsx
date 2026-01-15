import ProjectCard from "./ProjectCard";

function ProjectList({ projects, onDelete }) {
  if (projects.length === 0) {
    return <p className="text-center text-gray-500 mt-4">No projects found</p>;
  }

  return (
    <div className="flex flex-col gap-3 mt-4">
      {projects.map((project) => (
        <ProjectCard key={project.id} project={project} onDelete={onDelete} />
      ))}
    </div>
  );
}

export default ProjectList;
