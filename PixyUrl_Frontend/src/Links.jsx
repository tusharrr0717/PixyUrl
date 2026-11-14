import React from 'react'
import Cards from './Cards'
import gsap from 'gsap'
import { ScrollToPlugin } from 'gsap/ScrollToPlugin'
import { useRef ,useEffect} from 'react'
import {v4} from 'uuid'

gsap.registerPlugin(ScrollToPlugin)

function Links(props) {

   const ref = useRef(null)
  const target = useRef(0) 

  return (
   <div ref={ref} className='scrollbar-none  flex flex-col  m-10 flex  h-[60%] w-[80%] z-20  items-center gap-6 cards bg-[#535252] '>
        {props.urls.map((url)=>{
            let urlTitle="Link"
            if(url.urlTitle){
                 urlTitle = url.urlTitle.slice(0,15)
            }
            return <Cards data={url} fetch={props.fetch} key={v4()}/>
        })}
    </div>
  )
}

export default Links