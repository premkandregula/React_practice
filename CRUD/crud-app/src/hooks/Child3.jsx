import React from 'react'

const Child3 = () => {
   let x = useContext(GlobalDataProvider);
   console.log(x);
  return (
    <div> Child3
        <h1>{x}</h1>
    </div>
  )
}

export default Child3
