import { StrictMode } from 'react'
import { ThemeSwitcherProvider } from 'react-css-theme-switcher'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import './index.css'

const base = import.meta.env.BASE_URL

const themes = {
  obsidian: `${base}themes/obsidian.css`,
  aurora: `${base}themes/aurora.css`,
  paper: `${base}themes/paper.css`,
}

const savedTheme =
  typeof window !== 'undefined'
    ? window.localStorage.getItem('nexus-theme') || 'paper'
    : 'paper'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeSwitcherProvider themeMap={themes} defaultTheme={savedTheme}>
      <App />
    </ThemeSwitcherProvider>
  </StrictMode>,
)
