import React from 'react'
import Styles from "./nav.module.css"
import { FaUser } from "react-icons/fa";

const Profile = () => {
  return (
    <div className={Styles.profileBlock}>
        <a href ="users">
          <span><FaUser /></span>
          <span>User Profile</span>
        </a>
        
      
    </div>
  )
}

export default Profile
