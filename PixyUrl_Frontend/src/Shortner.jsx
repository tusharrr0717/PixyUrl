import React, { useEffect, useState,createContext } from 'react';
import gsap from 'gsap'
import { useGSAP } from '@gsap/react';
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import Loader from './Loader';
import Links from './Links';
import { useNavigate } from 'react-router';
import backbtn from './assets/backbtn.png'
import Alert from './Alert'
import LoadingScreen from './LoadingScreen';
import { ShortnerContext } from './ShortnerContext';
import bg from './assets/b.png'
import Features from './Features'

import axios from 'axios';



gsap.registerPlugin(useGSAP,ScrollTrigger)
function Shortner() {
  const [inputState,setInputState] = useState("");
  const [isLoading,setIsLoading] = useState(false);
  const [result,setResult] = useState("")
  const [isShorted,setIsShorted] = useState(false)
  const [urls,setUrls] = useState([]);
  const [copied, setCopied] = useState(false);
  const navigate = useNavigate();
  const [deleted, setDeleted] = useState(false);

  
  async function getCsrfToken() {
     setIsLoading(true)
   const res = await axios.get("/api/appuser/csrf",{
    withCredentials:true
   })
   const data = await res.data;
   setIsLoading(false)
   return data.token;
   
  }

async function handleCopy() {
  
  try {
    await navigator.clipboard.writeText(result)   // shortUrl = the text you want to copy
    setCopied(true)
    setTimeout(() => {setCopied(false) ;setIsShorted(false)}, 5000)        // go back to "Copy" after 2 seconds
  } catch (error) {
    console.log('Copy failed:', error)
  }
}
const backToHome=()=>{
  navigate("/")
}

async function checkLogin(){
    try{
        let res =  await axios.get("/api/appuser/me",{
          withCredentials:true
        })
      let data = await res.data
      if(!data){
          navigate("/")
      }
      }catch(err){
        navigate("/")
      }
  }

  async function fetchUrls(){
          checkLogin()
         
          setIsLoading(true)
          let res = await axios.get("/api/url/getAll",{
            withCredentials:true
          })
          let data = await res.data
          setIsLoading(false)
          setUrls(data);
          
  }
useEffect(() => {
  fetchUrls();
}, []);

  function handleText(e){
     setInputState(e.target.value)
  
  }

  async function handleSubmit(){
    if(!isValidUrl(inputState)){
      return;
    }
    const token = await getCsrfToken()
    setIsLoading(true)
    let res = await axios.post("/api/url/shorten",{
      longUrl:inputState
    },{
      withCredentials:true,
      headers:{
        'Content-Type':'application/json',
        "X-XSRF-TOKEN": token,
      }
      
    })

    let data =await res.data
    
    setIsShorted(true)
    setInputState("")
    setResult(data)
    fetchUrls()
    setIsLoading(false)
  }
  function downloadQr(){
    window.location.href=`/api/qr/${result.slice(31)}`
  }
  
  async function deleteUrl(shortUrl) {

    const token = await getCsrfToken()
    
    let res = await axios.delete(`/api/url/deleteurl/${shortUrl}`,{
      withCredentials:true,
      headers:{
        "X-XSRF-TOKEN":token
      }
    })

    let data = res.data
    if(data){
      setTimeout(()=>{
        setDeleted(true)
      },2000)
      setTimeout(()=>{
         setDeleted(false)
      },5500)
    }
    fetchUrls()
    
  }

  const isValidUrl = (text) => {
    try {
    const url = new URL(text)
    return url.protocol === 'http:' || url.protocol === 'https:'
    } catch {
    return false
    }
   }
 
 
  return (
    <>  {isLoading && <LoadingScreen/>}
         
    <div data-lenis-prevent className='w-full min-h-screen bg-[#191919] overflow-x-hidden mainHeadFont overflow-x-clip'>
         {deleted&& <Alert msg="Url Deleted Successfully" good={true}/>}

        <div className='bg-[#191919] border-b border-gray-600 w-[100%] shrink-0  overflow-y-hidden'>

        <div className='flex items-center justify-between py-2 '>
          <div className='mainHeadFont text-3xl md:text-5xl text-white overflow-y-hidden ml-10' onClick={()=>{navigate("/")}}>PixyUrl</div>     
          <div className='flex w-[45%] lg:w-[54%] space-x-10 text-xl text-gray-300 navHeadFont'>
            <div onClick={backToHome} className='cursor-pointer hover:text-white  duration-300 ease-in-out border-0 hover:border-b-3 border-white  p-1 flex'> <img  src={backbtn} alt="" className='h-7'/> Back To Home</div>
          </div>
        </div>
        </div>
        <h1 className=' text-white text-xl md:text-5xl mt-10 my-5 text-center'>Shorten Your Url Here</h1>
        <div className='bg-[#282828] flex  flex-col items-center w-[90%] md:w-[60%]  text-white ml-auto mr-auto'>
            <div className=' w-[100%] flex justify-center my-6'>
                <input value={inputState} onChange={handleText} type="text" name="" id="" className='h-12 border-2 w-[70%]  border-0 border-white outline-0 p-3 ' placeholder='Put your url here...' />
                <button onClick={handleSubmit} className='bg-lime-500 p-2 h-12  cursor-pointer '>Shorten</button>
            </div>
            <h1 className='text-3xl '>Your Short Url</h1>
            {isShorted?<div className='w-[100%] flex flex-col items-center'>
                <div className='w-[100%] flex justify-center my-4'>
                  <input type="text" name="" id="" value={result} className='h-12 border-2 w-[70%]  border-0 border-white outline-0 p-3 ' placeholder='Shorted Url' />
                  <button onClick={handleCopy}  className='bg-lime-500 p-2 h-12  w-21 cursor-pointer'>{copied?"copied!":"copy"}</button>
                </div>
                <button onClick={downloadQr} className='text-xl border-2 p-2 my-2 w-44'>Download Qr</button>
            </div>:<div className='w-[100%] flex flex-col items-center pointer-events-none'>
              <div className='h-[100%] w-[100%] bg-white/40'></div>
                <div className='w-[100%] flex justify-center my-4'>
                  <input type="text" name="" id="" className='pointer-events-none h-12 border-2 w-[70%]  border-0 border-white outline-0 p-3 ' placeholder='Shorted Url' />
                  <button onClick={handleCopy}  className='pointer-events-none bg-lime-500 p-2 h-12  w-21 '>{copied?"copied!":"copy"}</button>
                </div>
                <button onClick={downloadQr} className='pointer-events-none text-xl border-2 p-2 my-2 w-44'>Download Qr</button>
            </div>}
        </div>
        <Features/>
    </div>
      
    <ShortnerContext.Provider value={{deleteUrl}}>
             <Links urls={urls} fetch={fetchUrls} />
         </ShortnerContext.Provider>
    </>
   
  )
}

export default Shortner