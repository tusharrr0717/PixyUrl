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
        <div className='mainHeadFont text-white fixed top-30 left-auto right-auto  text-white text-center h-[4%] w-[70%] lg:w-[20%] text-md lg:text-xl z-30 bg-lime-600 alrt'>{props.msg}</div>
        :<div className='text-white fixed top-30 left-auto right-auto  white text-center h-[5%] w-[70%] lg:w-[20%] text-md lg:text-xl z-30 bg-red-600 alrt'>{props.msg}</div>}
    </>
  )
}

export default Alert