import React from 'react'
import { NavLink } from 'react-router-dom'
import styles from './Sidebar.module.css'

export default function Sidebar() {
  return (
    <aside className={styles.sidebar}>
      <nav>
        <ul>
          <li>
            <NavLink
              to="/dashboard"
              className={({ isActive }) => `${styles.link} ${isActive ? styles.active : ''}`}
            >
              Dashboard
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/users"
              className={({ isActive }) => `${styles.link} ${isActive ? styles.active : ''}`}
            >
              Users
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/settings"
              className={({ isActive }) => `${styles.link} ${isActive ? styles.active : ''}`}
            >
              Settings
            </NavLink>
          </li>
        </ul>
      </nav>
    </aside>
  )
}
