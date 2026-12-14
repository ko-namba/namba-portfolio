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
            カンプを忠実に再現することを心がけています。カンプにない画面は、DTPオペレーターの経験を活かして実装しています。
          </p>
          <p>
            クレリライフの4件は基本のレイアウトが同じなので、共通部分のコードをそろえて、<span className="keep-phrase">すぐ実装できる</span>ようにしています。<span className="keep-phrase">4件とも、画面の幅が変わっても</span>崩れないようにしています。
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
