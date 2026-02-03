import axios from 'axios';
import React , { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';

const Edit = () => {
    const [name, setName] = React.useState("");
    const [email, setEmail] = React.useState("");
    const [phone, setPhone] = React.useState("");

    let navigate = useNavigate();

    const data = useParams();

    useEffect(() => {
        axios.get("http://localhost:8000/data/"+data.id)
        .then(res => {console.log(res.data.name)
            setName(res.data.name);
            setEmail(res.data.email);
            setPhone(res.data.phone);
        })
        .catch(err => console.log(err))
    }, [])

    // ! updating
     
    let handleSubmit = e => {
        e.preventDefault();
        let payload = { name, email, phone }; 
        axios.put("http://localhost:8000/data/"+data.id, payload)
        .then(res=>{
            toast.success("data updated successfully");
            navigate("/dashboard");
        }) 
        .catch(err => toast.error("Error updating data"));
        // axios.post("http://localhost:8000/data", data) 
        // .then(res=>{
        //     toast.success("data added successfully");
        //     navigate("/dashboard");
        // })
        // .catch(err=>toast.error("Error adding data"));
    }
         return (
    <div>
        <h1>update user</h1>
      <form onSubmit={handleSubmit}> 
        <input type="text" placeholder="enter username" value={name} onChange={e => setName(e.target.value)} />
        <br /><br />
        <input type="email" placeholder="enter email" value={email} onChange={e => setEmail(e.target.value)} /> 
        <br /><br />
        <input type="phone" placeholder="enter phone" value={phone} onChange={e => setPhone(e.target.value)} />
        <br /><br />
        <input type="submit" value ="Edit"/>
        <a href="/dashboard">Go to Dashboard</a>
        
      </form>
    </div>
  )
}

export default Edit
