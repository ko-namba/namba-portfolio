import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { redirectLegacyHash } from './routes'

if (!redirectLegacyHash()) {
  const root = document.getElementById('root')!
  const app = (
    <StrictMode>
      <App />
    </StrictMode>
  )

  // ビルド時に書き出したHTMLがあるときはそれを使い、開発中の空HTMLはここから描画する
  if (root.hasChildNodes()) {
    hydrateRoot(root, app)
  } else {
    createRoot(root).render(app)
  }
}
