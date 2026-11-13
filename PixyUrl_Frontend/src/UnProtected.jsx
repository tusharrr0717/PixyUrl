import React from 'react'
import Home from './Home'
import About from './About'

function UnProtected() {
  return (
       <div id="smooth-wrapper" >
      <div id="smooth-content" className="overflow-x-hidden">
        <Home />
        <About/>
        
      </div>
    </div>
  )
}

export default UnProtected