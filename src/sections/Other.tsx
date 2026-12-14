import { projects } from '../data/projects'
import ProjectCard from '../components/ProjectCard'
import './Coding.css'

function Other() {
  const otherProjects = projects.filter((project) => project.category === 'other')

  return (
    <section className="coding" id="other">
      <header className="coding-intro">
        <h1 className="coding-title">自分で設計した画面</h1>
        <div className="coding-lead">
          <p>課題の整理から、画面や公開アプリまで自分で作ったものです。</p>
          <p>ごみ日和と yoru-Gohan は、判断の理由をケーススタディに書いています。画像から開けます。</p>
        </div>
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
