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
        <div className="coding-lead">
          <p>公開アプリと、自分で考えて作った画面のケーススタディです。</p>
          <p>家計簿アプリは TypeScript と React で、画面からデータの保存まで作っています。</p>
          <p>ほかに、ごみ日和と yoru-Gohan の画面も自分で考えて作りました。</p>
        </div>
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
