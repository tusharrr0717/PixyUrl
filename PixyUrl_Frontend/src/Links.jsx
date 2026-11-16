import React from 'react'
import Cards from './Cards'
import refreshbtn from './assets/refreshbtn.png'
import gsap from 'gsap'
import { ScrollToPlugin } from 'gsap/ScrollToPlugin'
import { useRef ,useEffect,useState} from 'react'
import {v4} from 'uuid'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollToPlugin,useGSAP)

function Links(props) {

   const ref = useRef(null)
  const target = useRef(0) 
  const tweenRef = useRef(null);
   let refr =useRef()
    let[isLoading,setIsLoading]= useState(false);

      useGSAP(()=>{
  
   
    tweenRef.current = gsap.to(refr.current,{
        rotate:360,
        repeat:-1,
        ease:'none'
      })
    
  })

  useEffect(()=>{
   if(isLoading){
    tweenRef.current.play()
   }else{
    tweenRef.current.pause()
   }
  },[isLoading])

  return (
   <div data-lenis-prevent ref={ref} className='absolute top-108 m-4 min-h-[28%] max-h-[40%] w-[80%] z-20 cards bg-[#242323] overflow-y-scroll scrollbar-thumb-white'>
     <div className='flex justify-center items-center'>
      <div className='fixed lg:ml-[1%] h-5 w-[80%] bg-[#242323] '></div>
      <h1 ref={refr} onClick={props.fetch}  className='mainContentFont cursor-pointer text-white text-2xl m-4 fixed mt-16 bg-[#242323]'>Your Urls</h1>
      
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