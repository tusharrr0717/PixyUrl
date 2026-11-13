import React, { useEffect, useRef, useState } from 'react'
import refreshbtn from './assets/refreshbtn.png'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(useGSAP)

function Cards(props) {
  let [isClicked,setIsClicked] = useState(false);
  let[isLoading,setIsLoading]= useState(false);
  const tweenRef = useRef(null);
  let refr =useRef()
  let [clicks,setClicks] = useState([props.data.totalClicks,props.data.uniqueClicks])

  const longUrl = props.data.longUrl.slice(0,16)+"..."
  let urlTitle = "Link"
  
  if(props.data.urlTitle!==null){
    urlTitle = props.data.urlTitle.slice(0,15)
  }
  const shortUrl = props.data.shortUrl

  const [copied,setCopied] = useState(false);
  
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
  
  async function handleRefresh(){
           setIsLoading(true)
           console.log(shortUrl.slice(24))
          let res = await fetch(`https://pixyurl.onrender.com/api/url/getClicks/${shortUrl.slice(24)}`,{
            method:"GET",
            credentials:"include"
          })
        
          let data = await res.json()
          console.log(data)
          
          setClicks(data)
          setIsLoading(false)
          
}
  
  async function handleCopy() {
  try {
    await navigator.clipboard.writeText(shortUrl)   // shortUrl = the text you want to copy
    setCopied(true)
    setTimeout(() => {setCopied(false)}, 2000)        // go back to "Copy" after 2 seconds
  } catch (error) {
    console.log('Copy failed:', error)
  }
}

  return (
    <>
   <div  className='z-20  h-72 w-60 shrink-0 m-4   bg-white rounded-xl p-4 mainHeadFont shrink-0 '>
      <div className=' flex items-center'>{props.data.urlIco && <img src={props.data.urlIco} alt="" className='h-8 mr-2' /> }
      <p ><b>{urlTitle}</b></p></div>
      
       <div className='flex'>
        <div className='flex flex-col  '>
        <p> Totalclick:<b> {clicks[0] }</b> </p>
        
        <p> Uniqueclick:<b> {clicks[1] }</b></p>
      </div>
       <button ref={refr} onClick={handleRefresh} className='refresh bg-lime-500 m-1 p1 rounded-4xl h-[4%] cursor-pointer'><img src={refreshbtn} alt="refr" className='h-6'/></button>
       </div>
      
      
        <div   className='h-[60%] lg:h-[65%]  bg-lime-200 mt-2 p-2 rounded-xl '>
          <p className='m-2 h-[50%] break-all'><b>Short Url: </b> {shortUrl}</p>
          <button onClick={handleCopy} className='bg-lime-500 rounded-2xl px-2 hover:bg-lime-300 m-2' >{copied?"copied!":"copy"}</button>
          
        </div>
    </div>
    </>
  )
}

export default Cards