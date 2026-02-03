import React, { Component } from 'react'

export default class CBCForm extends Component {
    nameRef = React.createRef();
    emailRef = React.createRef();
    pswdRef = React.createRef();
    phoneRef = React.createRef();  
    
    handleSubmit = (e) => {
        e.preventDefault();    
        let un = this.nameRef.current.value;
        let uemail = this.emailRef.current.value;
        let upswd = this.pswdRef.current.value;
        let uphone = this.phoneRef.current.value;
        console.log(un, uemail, upswd, uphone);   
      
    }
  render() {
    return (
      <div>
        <form onSubmit={this.handleSubmit}>
            <label htmlFor="name">Name:</label>
            <input type="text" id="name" placeholder="Enter name" ref={this.nameRef} />
            <br/>
            <label htmlFor="email">Email:</label>
            <input type="email" id="email" placeholder="Enter email" ref={this.emailRef} />
            
            <br/>
            <label htmlFor="pswd">Password:</label>
            <input type="password" id="pswd" placeholder="Enter password" ref={this.pswdRef} />
            <br/>
            <label htmlFor="phone">Phone</label>
            <input type="tel" id="phone" placeholder="Enter phone number" ref={this.phoneRef} />
            <br/>
            <input type = "submit" />
        </form>
      </div>
    )
  }
}


