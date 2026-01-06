import React, { useEffect, useState } from 'react'
import styles from '../styles/Settings.module.css'

export default function Settings() {
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light')

  useEffect(() => {
    // apply theme to document element
    if (theme === 'dark') {
      document.documentElement.setAttribute('data-theme', 'dark')
    } else {
      document.documentElement.removeAttribute('data-theme')
    }
    localStorage.setItem('theme', theme)
  }, [theme])

  return (
    <div className={styles.settingsPage}>
      <h1>Settings</h1>
      <div className={styles.row}>
        <label>
          <input
            type="radio"
            name="theme"
            value="light"
            checked={theme === 'light'}
            onChange={() => setTheme('light')}
          />
          Light
        </label>
        <label>
          <input
            type="radio"
            name="theme"
            value="dark"
            checked={theme === 'dark'}
            onChange={() => setTheme('dark')}
          />
          Dark
        </label>
      </div>

      <p className={styles.note}>Theme is persisted to localStorage and applied globally.</p>
    </div>
  )
}
