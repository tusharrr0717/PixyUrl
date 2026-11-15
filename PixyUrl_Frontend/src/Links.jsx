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
   <div data-lenis-prevent ref={ref} className='absolute top-116 m-4 min-h-[20%] max-h-[40%] w-[80%] z-20 cards bg-[#242323] overflow-y-scroll scrollbar-thumb-white'>
     <div className='flex justify-center items-center '>
      <h1 className='mainContentFont text-white text-2xl m-4'>Your Urls</h1>
      <button ref={refr} onClick={props.fetch} className='h-6 refresh bg-lime-500  p1 rounded-4xl  cursor-pointer'><img src={refreshbtn} alt="refr" className='h-6'/></button>
     </div>
        {props.urls.map((url)=>{
            let urlTitle="Link"
            if(url.urlTitle){
                 urlTitle = url.urlTitle.slice(0,15)
            }
            return <Cards data={url} fetch={props.fetch} key={v4()} delete={props.delete}/>
        })}
    </div>
  )
}

export default Links