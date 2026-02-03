import React from 'react'



export const GlobalDataProvider = ({ children, value = 'Hello from context api' }) => {
  return (
    <GlobalDataProvider.Provider value={value}>
      {children}
    </GlobalDataProvider.Provider>
  )
}

export default GlobalDataProvider
