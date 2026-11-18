import React, { useEffect, useRef, useState,useContext } from 'react'
import refreshbtn from './assets/refreshbtn.png'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react';
import {ShortnerContext} from './ShortnerContext.jsx'
import axios from 'axios';
import { useNavigate } from 'react-router';

gsap.registerPlugin(useGSAP)

function Cards(props) {
  let {deleteUrl} = useContext(ShortnerContext)
  let navigate = useNavigate();
  let[isLoading,setIsLoading]= useState(false);
  const tweenRef = useRef(null);
  let refr =useRef()
  let [clicks,setClicks] = useState([props.data.totalClicks,props.data.uniqueClicks])

  
  const longUrl = props.data.longUrl.slice(0,16)+"..."
  let urlTitle = "Your Custom Link"
  
  if(props.data.urlTitle!==null && props.data.urlTitle!==""){
    urlTitle = props.data.urlTitle.slice(0,16)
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

  function handleDelete(){
    
    deleteUrl(shortUrl.slice(31))
  }
 
  async function handleRefresh(){
           setIsLoading(true)
         
          let res = await axios.get(`/api/url/getClicks/${shortUrl.slice(31)}`,{
            withCredentials:true
          })
        
          let data = await res.data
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
   <div  className='z-20  flex shrink-0 m-4 mt-8   bg-[#191919] text-white  p-4 mainHeadFont shrink-0 '>
      <div className=' flex flex-col lg:flex-row gap-2 items-center'>
      <img src={props.data.urlIco} alt="" className='h-8' />
      <p ><b>{urlTitle}</b></p>
      <p> |</p>
      <p> Totalclick:<b> {clicks[0] }</b> </p>
      
      <p> Uniqueclick:<b> {clicks[1] }</b></p>
      
      <button ref={refr} onClick={handleRefresh} className='refresh bg-lime-500  p1 rounded-4xl  cursor-pointer'><img src={refreshbtn} alt="refr" className='h-6'/></button>
       <p> |</p>
      <p className='break-all text-center cursor-pointer' onClick={()=>{navigate(shortUrl)}}><b>Short Url: </b> {shortUrl}</p>
      <button onClick={handleCopy} className='bg-lime-500 rounded-2xl  hover:bg-lime-300 m-2 px-2' >{copied?"copied!":"copy"}</button>
      <button onClick={handleDelete} className='cursor-pointer  ' ><img src="https://img.icons8.com/?size=100&id=9lB4p3bBjCNX&format=png&color=000000" alt="delete" className='h-7'/></button>
      </div>
    </div>
    </>
  )
}

export default Cards