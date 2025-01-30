import React from 'react'
import styles from './Footer.module.css'

export const Footer = () => {
  const { footer } = styles;
  return (
    <footer className={footer}>
      <div>
        Footer
      </div>
    </footer>
  )
}

export default Footer
