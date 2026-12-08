import { projects } from '../data/projects'
import ProjectCard from '../components/ProjectCard'
import './Coding.css'

function Other() {
  const otherProjects = projects.filter((p) => p.category === 'other')

  return (
    <section className="coding" id="other">
      <header className="coding-intro">
        <h1 className="coding-title">個人制作物</h1>
        <p className="coding-period">制作実績</p>
        <p className="coding-note">
          ※画像をクリックすると、公開ページまたはケーススタディへ移動します。
        </p>
      </header>

      <ul className="coding-list">
        {otherProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </ul>
    </section>
  )
}

export default Other
