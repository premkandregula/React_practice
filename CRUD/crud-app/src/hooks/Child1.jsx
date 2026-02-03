import React from 'react'
import Child2 from './Child2'

const Child1 = () => {
    const y = useContext(GlobalDataProvider);
  return (
    <div>Child1
        <h2>{y}</h2>
        <Child2 />
      
    </div>
  )
}

export default Child1
