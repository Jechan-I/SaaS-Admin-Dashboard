import React from 'react'
import styles from './Header.module.css'

export default function Header() {
  return (
    <>
      <a href="#main" className={styles.skip}>Skip to content</a>
      <header className={styles.header}>
        <div className={styles.brand}>SaaS Dashboard</div>
        <div className={styles.actions}>
          <button className={styles.iconBtn} aria-label="Notifications">🔔</button>
          <button className={styles.iconBtn} aria-label="Profile">👤</button>
        </div>
      </header>
    </>
  )
}
