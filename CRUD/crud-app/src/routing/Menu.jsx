import React from 'react'
import Styles from "./nav.module.css";
import { Link } from 'react-router-dom';

const Menu = () => {
  return (
    <div className={Styles.menuLinks}>
       
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/classrooms">ClassRooms</Link>
        <Link to="/assessment">Assessments</Link>
        <Link to="/store">Store</Link>
        <Link to="/calender">Calender</Link>
        <Link to="/news">News</Link>
        <Link to="/blog">Blog</Link>  

    </div>
  )
}

export default Menu
