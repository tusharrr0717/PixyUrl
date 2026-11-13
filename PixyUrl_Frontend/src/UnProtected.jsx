import React from 'react'
import Home from './Home'

function UnProtected() {
  return (
       <div id="smooth-wrapper" >
      <div id="smooth-content" className="overflow-x-hidden">
        <Home />
        
      </div>
    </div>
  )
}

export default UnProtected