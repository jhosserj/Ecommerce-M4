import React from 'react'
import styles from "./Navbar.module.css";
import { Link } from '@mui/material';




export const Navbar = () => {
  const { navbar, navbar__itemContainer, navbar__item } = styles;
  return (
    <nav className={navbar} >
      <div className='bleed'>
        <ul className={navbar__itemContainer} >
          <li className={navbar__item} >
            <Link href="/" >Home</Link>
          </li>
          <li className={navbar__item} >
            <Link href="/products" >Products</Link>
          </li>
          <li className={navbar__item} >
            <Link href="/cart" >Cart</Link>
          </li>
          <li className={navbar__item} >
            <Link href="/dashboard" >Dashboard</Link>
          </li>
        </ul>
      </div>
    </nav>
  )
}

export default Navbar
