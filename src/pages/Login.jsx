import React from 'react'
import styles from '../styles/Login.module.css'

export default function Login() {
  return (
    <div className={styles.loginWrap}>
      <form className={styles.form}>
        <h1>Sign in</h1>
        <label>
          Email
          <input type="email" name="email" />
        </label>
        <label>
          Password
          <input type="password" name="password" />
        </label>
        <button type="submit">Sign in</button>
      </form>
    </div>
  )
}
