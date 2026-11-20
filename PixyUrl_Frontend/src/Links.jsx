import React from 'react'
import Cards from './Cards'
import gsap from 'gsap'
import { ScrollToPlugin } from 'gsap/ScrollToPlugin'
import { useRef} from 'react'
import {v4} from 'uuid'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollToPlugin,useGSAP)

function Links(props) {
   const ref = useRef(null)
   let refr =useRef()

  return (
   <div  ref={ref} className=' m-4 min-h-[40%] max-h-[40%] w-[80%] z-20 cards bg-[#242323] overflow-x-hidden scrollbar-thumb-white'>
     <div className='flex justify-center items-center'>
      
      <h1 ref={refr} onClick={props.fetch}  className='mainContentFont cursor-pointer text-white text-2xl m-4 bg-[#242323]'>Your Urls</h1>
      
     </div>
        {props.urls.map((url)=>{
            let urlTitle="Link"
            if(url.urlTitle){
                 urlTitle = url.urlTitle.slice(0,15)
            }
            return <Cards data={url}  key={v4()} />
        })}
    </div>
  )
}

export default Links