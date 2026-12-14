import { projects } from '../data/projects'
import ProjectCard from '../components/ProjectCard'
import './Coding.css'

function Coding() {
  const lpProjects = projects.filter((project) => project.category === 'web')
  const featured = lpProjects.filter((project) => project.detailed)
  const more = lpProjects.filter((project) => !project.detailed)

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
            代表の3件は、ページの途中への移動や、ボタンを押したあとの動きまで担当しています。
          </p>
        </div>
      </header>

      <div className="coding-group">
        <h2 className="coding-subhead">代表の3件</h2>
        <ul className="coding-list">
          {featured.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </ul>
      </div>

      <div className="coding-group">
        <h2 className="coding-subhead">その他の公開実績</h2>
        <p className="coding-note">画像を押すと、公開中のページへ移動します。</p>
        <ul className="coding-list">
          {more.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </ul>
      </div>
    </section>
  )
}

export default Coding
