import React from 'react'
import { useRef } from 'react'

const FBCform = () => {
    let nameRef = useRef();
    let emailRef = useRef();
    let pswdRef = useRef();
    let phoneRef = useRef();

  return (
    <div>
        <form onSubmit={(e) => {
            e.preventDefault();
            console.log(nameRef.current.value, emailRef.current.value, pswdRef.current.value, phoneRef.current.value);
        }}>
            <label htmlFor="name">Name:</label>
            <input type="text" id="name" placeholder="Enter name" ref={nameRef} />
            <br/>
            <label htmlFor="email">Email:</label>
            <input type="email" id="email" placeholder="Enter email" ref={emailRef} />
            
            <br/>
            <label htmlFor="pswd">Password:</label>
            <input type="password" id="pswd" placeholder="Enter password" ref={pswdRef} />
            <br/>
            <label htmlFor="phone">Phone</label>
            <input type="tel" id="phone" placeholder="Enter phone number" ref={phoneRef} />
            <br/>
            <input type = "submit" />
        </form>
      
    </div>
  )
}

export default FBCform
