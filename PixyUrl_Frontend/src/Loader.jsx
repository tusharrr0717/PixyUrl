import React from 'react'
import star from './assets/svg-polygon.png'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(useGSAP)

function Loader() {
 
    useGSAP(()=>{
        gsap.to(".load",{
            rotate:360,
            duration:2,
            repeat:-1,
            ease:'power2.out'
        })
    })

  return (
    <img src={star} alt="" className='load h-10'/>
  )
}

export default Loader