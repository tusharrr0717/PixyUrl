import { useGSAP } from '@gsap/react'
import React from 'react'
import gsap from 'gsap'

gsap.registerPlugin(useGSAP)
function Alert(props) {
    useGSAP(()=>{
        gsap.from('.alrt',{
            y:100,
            opacity:0,
            ease:'power1.out'
        })
        gsap.to('.alrt',{
            y:-100,
            opacity:0,
            delay:2,
            ease:'power1.out'
        })
    })

  return (
    <>
        {props.good?
        <div className='mainHeadFont text-white fixed top-28 left-1/2 -translate-x-1/2  text-white text-center  text-md lg:text-xl z-30 bg-lime-600 alrt'>{props.msg}</div>
        :<div className='text-white fixed top-28 left-1/2 -translate-x-1/2  white text-center text-md lg:text-xl z-30 bg-red-600 alrt'>{props.msg}</div>}
    </>
  )
}

export default Alert