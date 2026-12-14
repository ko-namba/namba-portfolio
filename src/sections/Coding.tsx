import { projects } from '../data/projects'
import ProjectCard from '../components/ProjectCard'
import './Coding.css'

function Coding() {
  const lpProjects = projects.filter((project) => project.category === 'web')

  return (
    <section className="coding" id="coding">
      <header className="coding-intro">
        <h1 className="coding-title">公開したLP</h1>
        <div className="coding-lead">
          <p>
            制作会社の公開案件です。デザイナーのカンプから、HTML / CSS / JavaScript
            で実装しています。
          </p>
          <p>
            カンプにある画面は忠実に写しています。カンプにない、PCとスマホの間の幅は、自分で実装して確認してもらっています。
          </p>
        </div>
        <p className="coding-note">画像を押すと、公開中のページへ移動します。</p>
      </header>

      <ul className="coding-list">
        {lpProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </ul>
    </section>
  )
}

export default Coding
