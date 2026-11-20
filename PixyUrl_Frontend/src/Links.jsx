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
   <div data-lenix-prevent  className='w-[80%] min-h-[50vh] mt-2 my-10 bg-[#292929]'>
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