import type { Project } from '../data/projects'
import { onLinkClick, pathFor } from '../routes'
import '../sections/Coding.css'

interface Props {
  project: Project
}

function ProjectCard({ project }: Props) {
  const isCaseStudy = Boolean(project.caseStudyId)
  const media = (
    <>
      <span className="coding-card-media">
        {project.image ? (
          <img
            className="coding-card-image"
            src={project.image}
            alt={`${project.title}の画面キャプチャ`}
            loading="lazy"
          />
        ) : (
          <span className={`coding-card-fallback tone-${project.id}`} />
        )}
      </span>
      <span className="coding-card-meta">
        <span className="coding-card-kind">{project.label}</span>
        <span className="coding-card-title">{project.title}</span>
        {project.contribution ? (
          <span className="coding-card-label">{project.contribution}</span>
        ) : null}
      </span>
    </>
  )

  return (
    <li>
      <article className="coding-card">
        {isCaseStudy ? (
          <a
            className="coding-card-link"
            href={pathFor('other', project.caseStudyId)}
            onClick={onLinkClick}
          >
            {media}
          </a>
        ) : (
          <a
            className="coding-card-link"
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            {media}
          </a>
        )}
        {project.githubUrl && (
          <a
            className="coding-card-github"
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
        )}
      </article>
    </li>
  )
}

export default ProjectCard
