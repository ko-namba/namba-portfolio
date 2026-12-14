import { spotlightProjects } from '../data/projects'
import ProjectCard from '../components/ProjectCard'
import { onLinkClick, pathFor } from '../routes'
import './About.css'
import './Coding.css'

function About() {
  return (
    <section className="about" id="about">
      <h1 className="about-name">難波 昂輝</h1>
      <p className="about-role">
        制作会社で、デザイナーのカンプを公開ページにする実装を担当しています。
      </p>
      <p className="about-career">
        DTPオペレーターを3年担当したあと、Webコーダー・プログラマーを1年から現在まで担当しています。
      </p>

      <div className="about-body">
        <p>
          カンプは忠実に写しています。<span className="keep-phrase">PCとスマホの間</span>で、カンプにない画面は<span className="keep-phrase">自分で組んで</span>、<span className="keep-phrase">確認してもらっています</span>。
        </p>
        <p>
          担当している技術は HTML / CSS / JavaScript です。公開後の修正と、WordPress や Movable
          Type の更新も行っています。
        </p>
        <p>
          余白や、先に読ませる情報の順番など、紙の制作で身につけた判断を、画面の実装にも使っています。
        </p>
        <p>個人では、課題の整理から画面まで自分で作り、TypeScript と React で動かせます。</p>
      </div>

      <div className="about-block about-spotlight">
        <h2 className="about-heading">見てほしい3件</h2>
        <ul className="coding-list">
          {spotlightProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </ul>
        <p className="about-link-row about-more">
          <a className="about-link" href={pathFor('coding')} onClick={onLinkClick}>
            公開したLP一覧
          </a>
          <a className="about-link" href={pathFor('other')} onClick={onLinkClick}>
            自分で設計した画面の一覧
          </a>
        </p>
      </div>

      <div className="about-block">
        <h2 className="about-heading">できること</h2>
        <ul className="about-list">
          <li>
            <span className="about-list-label">Webページ（LP）</span>
            <span className="about-list-text">カンプからの実装（公開8件）</span>
          </li>
          <li>
            <span className="about-list-label">実務の技術</span>
            <span className="about-list-text">HTML / CSS / JavaScript</span>
          </li>
          <li>
            <span className="about-list-label">CMS</span>
            <span className="about-list-text">WordPress / Movable Type の更新</span>
          </li>
          <li>
            <span className="about-list-label">個人開発</span>
            <span className="about-list-text">TypeScript / React。Next.js は MoneyMind</span>
          </li>
          <li>
            <span className="about-list-label">デザインの理解</span>
            <span className="about-list-text">Figma / Illustrator / Photoshop / InDesign</span>
          </li>
          <li>
            <span className="about-list-label">資格</span>
            <span className="about-list-text">色彩検定2級・UC級</span>
          </li>
        </ul>
      </div>

      <div className="about-block">
        <h2 className="about-heading">連絡</h2>
        <p className="about-note">公開しているコードは GitHub にまとめています。</p>
        <p className="about-link-row">
          <a
            className="about-link"
            href="https://github.com/ko-namba"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
          <a
            className="about-link"
            href="https://moneymind-ai-zeta.vercel.app"
            target="_blank"
            rel="noopener noreferrer"
          >
            AI家計簿アプリ「MoneyMind」
          </a>
        </p>
      </div>
    </section>
  )
}

export default About
