import axios from 'axios'
import React, { useEffect , useState } from 'react'
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';

const Dashboard = () => {
  const [users, setUsers] = React.useState([])
  console.log(users);
  useEffect(() => {
    let x = axios.get("http://localhost:8000/data");
    x.then(res => setUsers(res.data))
    .catch(err => console.log(err))
  }, [])
// deleting user
  const deleteUser = (id) => {  
    let confirmDelete = window.confirm("Are you sure you want to delete this user?");
    if(confirmDelete){  
      axios.delete("http://localhost:8000/data/"+id)
      .then(res => {
        toast.success("User deleted successfully");
        setTimeout(() => {
          window.location.reload();
        }, 500);
      })
      .catch(err => toast.error("Error deleting user"));
    }
  }

  return (
    <div className='dashboard'>
      <Link to ="/users/signup">Add User</Link>
      <h1>List of Users</h1>
    {users && users.length > 0 ? (
      <table>
        <thead>
          <tr>
            <th>S1.No</th>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
          </tr>
        </thead>
        <tbody>
          {
            users.map((user, i) => {
              return (
                <tr key={i}>
                  <td>{user.id}</td>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>{user.phone}</td>
                 <td> <div className='actions'>
                  <a href={`/edit/${user.id}`} className='edit'>Edit</a>
                  <button className='delete' onClick={() => deleteUser(user.id)}>Delete</button>
                  </div> </td>
                  
                </tr>
              )
            
          })
}
        </tbody>
       
      </table>
    ) : <h1>No data found</h1>
  }
    </div>
  )

}

export default Dashboard
