import { onLinkClick, pathFor } from '../routes'
import './About.css'

function About() {
  return (
    <section className="about" id="about">
      <h1 className="about-name">難波 昂輝</h1>
      <p className="about-role">公開されているWeb画面を実装しています</p>

      <div className="about-body">
        <p>制作会社で、デザイナーのカンプをもとにしたLPの実装と、公開後の改修・運用をしています。</p>
        <p>担当している技術は HTML / CSS / JavaScript です。WordPress や Movable Type の更新も行っています。</p>
        <p>余白や、先に読ませる情報の順番など、紙の制作で身につけた判断を画面の実装にも使っています。</p>
        <p>
          個人では TypeScript と React で、家計簿アプリ「MoneyMind」を画面からデータ保存まで作って公開しています。
        </p>
        <p>
          UXの整理として、ゴミ出し忘れ防止アプリ「ごみ日和」のケーススタディもまとめています。
        </p>
        <p>
          「yoru-Gohan」では、土日に平日5日分を買いだめる人向けに、主菜・副菜・汁物、作り方、買い物リストの画面を自分で設計し、実装しました。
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
            <span className="about-list-text">WordPress / Movable Type / PHP</span>
          </li>
          <li>
            <span className="about-list-label">個人開発</span>
            <span className="about-list-text">TypeScript / React / Next.js（MoneyMind）</span>
          </li>
          <li>
            <span className="about-list-label">デザインの理解</span>
            <span className="about-list-text">Figma / Illustrator / Photoshop / InDesign</span>
          </li>
          <li>
            <span className="about-list-label">資格</span>
            <span className="about-list-text">色彩検定2級・UC級</span>
          </li>
          <li>
            <span className="about-list-label">UX</span>
            <span className="about-list-text">ごみ日和 / yoru-Gohan</span>
          </li>
        </ul>
      </div>

      <div className="about-block">
        <h2 className="about-heading">リンク</h2>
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
          <a
            className="about-link"
            href={pathFor('other', 'gomi-biyori')}
            onClick={onLinkClick}
          >
            ごみ日和 ケーススタディ
          </a>
          <a
            className="about-link"
            href={pathFor('other', 'yoru-gohan')}
            onClick={onLinkClick}
          >
            yoru-Gohan ケーススタディ
          </a>
        </p>
      </div>
    </section>
  )
}

export default About
