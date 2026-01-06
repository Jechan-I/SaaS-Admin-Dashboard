import React from 'react'
import styles from './Button.module.css'

export default function Button({ children, onClick, variant = 'primary', ...rest }) {
  return (
    <button className={`${styles.btn} ${styles[variant]}`} onClick={onClick} {...rest}>
      {children}
    </button>
  )
}
