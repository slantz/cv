import type {EssaySection} from "@/types/core";

interface Props {
  projects: EssaySection['projects'];
}

export function EssayHeadingProjects({projects}: Props) {
  if (!Array.isArray(projects)) {
    return null;
  }

  const validProjects = projects.filter((project) =>
    project &&
    typeof project.value === "string" &&
    (project.type === "text" || (project.type === "link" && typeof project.link === "string"))
  );

  if (validProjects.length === 0) {
    return null;
  }

  return (
    <span>
      {" — "}
      {validProjects.map((project, index) => {
        const isLast = index === validProjects.length - 1;

        const content =
          project.type === "text" ? (
            <i className="text-sm text-gray-300">{project.value}</i>
          ) : (
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-cyan-400 hover:text-cyan-300 transition-colors"
            >
              <i>{project.value}</i>
            </a>
          );

        return (
          <span key={project.value}>
            {content}
            {!isLast && ", "}
          </span>
        );
      })}
    </span>
  );
}
