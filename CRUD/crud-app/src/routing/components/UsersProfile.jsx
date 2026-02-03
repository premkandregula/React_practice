import React from 'react'
import { Link,Outlet } from 'react-router-dom';


const UsersProfile = () => {
  return (
    <div>
      <hr />
      <Link to="/users/signup">SignUp</Link> 
      <br /> 
      <Link to="/users/mysettings">My Settings</Link>

      <Outlet />
      </div>

  )
}

export default UsersProfile
