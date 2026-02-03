// import React from 'react'
// import Child1 from './hooks/Child1'
// import ContextApi from './hooks/ContextApi'

// const App = () => {
//   return (
//     <div> App
     

//       <ContextApi> 
            
//      </ContextApi>
//          <Child1/>
//     </div>
//   )
// }

// export default App

//! UseRefEx example

// import React from 'react';
// import UseRefEx from './hooks/UseRefEx';


// const App = () => {
//   return (
//     <div>
//       <UseRefEx />
//     </div>
//   )
// }

// export default App

//! CBCform example

// import React from 'react'
// import CBCForm from './formExamples/uncontrolled/CBCForm'

// const App = () => {
//   return (
//     <div>
//       <CBCForm />
//     </div>
//   )
// }

// export default App

//! FBCform example

// import React from 'react'
// import FBCform from './formExamples/uncontrolled/FBCform'

// const App = () => {
//   return (
//     <div>
//       <FBCform />
//     </div>
//   )
// }

// export default App

import Navbar from './routing/Navbar'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Calender from './routing/components/Calender';
import News from './routing/components/News';
import Blog from './routing/components/Blog';
import Assessments from './routing/components/Assessments';
import Store from './routing/components/Store';
import Dashboard from './routing/components/Dashboard';
import Classrooms from './routing/components/Classrooms';
import UsersProfile from './routing/components/UsersProfile';
import PortalContainer from './PortalContainer';
import SignUp from './routing/components/SignUp';
import mysettings from './routing/components/mysettings';
import Edit from './routing/components/Edit';
const App = () => {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
       
        <Route path ='/dashboard' element = {<Dashboard/>}/>
        <Route path ='/calender' element = {<Calender/>}/>
        <Route path ='/news' element = {<News/>}/>
        <Route path ='/blog' element = {<PortalContainer>
          <Blog/>
        </PortalContainer>}/>
        <Route path ='/assessment' element = {<Assessments/>}/>
        <Route path ='/classrooms' element = {<Classrooms/>}/>
        <Route path = '/store' element = {<Store/>}/>
        <Route path = '/users' element = {<UsersProfile/>}>
            <Route path = '/users/signup' element = {<SignUp/>}/>
            <Route path = '/users/mysettings' element = {<mysettings/>}/>
        </Route>
        <Route path = '/edit/:id' element = {<Edit/>}/>
            
            
      </Routes>
    </BrowserRouter>
    
  )
}

export default App
