import { useGSAP } from '@gsap/react'
import React, { use, useRef } from 'react'
import gsap from 'gsap'
import svgpolygon from './assets/svg-polygon.png'

gsap.registerPlugin(useGSAP)

function LoadingScreen() {
    const loadstar = useRef()
    useGSAP(()=>{
        
        gsap.to(loadstar.current,{
        rotate:360,
        duration:1,
        repeat:-1,
        ease:'power2.out'

      })
    })
  return (
    <div className='h-screen w-screen fixed top-0 bg-[rgba(0,0,0,0.5)] backdrop-blur-md z-100 flex justify-center items-center'>
        <img ref={loadstar} src={svgpolygon} alt="" className='h-[15%] '/>
      </div>
  )
}

export default LoadingScreen