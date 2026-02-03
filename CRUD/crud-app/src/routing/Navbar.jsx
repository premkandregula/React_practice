import React from 'react'
import Logo from './Logo'
import Menu from './Menu'
import Profile from './Profile'
import Styles from "./nav.module.css"
const Navbar = () => {
  return (
    
      <section id ={Styles.navBlock}>
        <article>
          <Logo/>
          <Menu/>
          <Profile/>
        </article>
      </section>
      
    
  )
}

export default Navbar



