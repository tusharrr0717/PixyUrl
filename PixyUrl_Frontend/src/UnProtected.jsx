import React from 'react'
import Home from './Home'
import About from './About'
import TempShortner from './TempShortner'

function UnProtected() {
  return (
     
      <div  className="overflow-x-hidden">
        <Home/>
        <About/>
        
      </div>
    
  )
}

export default UnProtected