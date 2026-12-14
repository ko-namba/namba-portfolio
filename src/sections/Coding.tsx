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
            カンプは忠実に写しています。<span className="keep-phrase">PCとスマホの間</span>で、カンプにない画面は<span className="keep-phrase">自分で組んで</span>、<span className="keep-phrase">確認してもらっています</span>。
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
