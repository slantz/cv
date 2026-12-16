import type {EssaySection} from "@/types/core";

interface Props {
  keyProjects: EssaySection['keyProjects'];
}

export function EssayKeyProjects({keyProjects}: Props) {
  if (!Array.isArray(keyProjects)) {
    return null;
  }

  const tags = keyProjects.filter((tag) => typeof tag === "string" && tag.trim().length > 0);

  if (tags.length === 0) {
    return null;
  }

  return (
    <div className="flex flex-wrap gap-2 mt-2">
      {tags.map((keyProject, keyProjectIndex) => (
        <span
          key={keyProjectIndex}
          className="px-2 py-1 text-xs rounded-full bg-gray-700 text-gray-300"
        >
          {keyProject}
        </span>
      ))}
    </div>
  )
}
