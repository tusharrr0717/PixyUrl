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
    setTimeout(() => {setCopied(false) ;setIsShorted(false)}, 2000)        // go back to "Copy" after 2 seconds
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
    <div   className='bg-[#191919] w-screen h-screen flex justify-center items-center overflow-x-hidden flex-col ' >
      {isLoading && <LoadingScreen/>}
      {deleted&& <Alert msg="Url Deleted Successfully" good={true}/>}
      <div className='bg-[#191919] border-b border-gray-600 w-[95%] shrink-0 absolute top-0  overflow-y-hidden'>

        <div className='flex items-center justify-between py-2 '>
          <div className='mainHeadFont text-3xl md:text-5xl text-white overflow-y-hidden'>PixyUrl</div>     
          <div className='flex w-[45%] lg:w-[54%] space-x-10 text-xl text-gray-300 navHeadFont'>
            <div onClick={backToHome} className='cursor-pointer hover:text-white  duration-300 ease-in-out border-0 hover:border-b-3 border-white  p-1 flex'> <img  src={backbtn} alt="" className='h-7'/> Back To Home</div>
          </div>
        </div>
      </div>

      <h1 className=' text-2xl absolute top-42 lg:text-6xl mainHeadFont shrink-0 text-white overflow-hidden'>SHORT YOUR LINKS HERE! </h1>
      
      <div className='absolute top-46 mt-13 overflow-y-hidden shrink-0'>
        <div className='flex w-72 lg:w-124 h-28  overflow-hidden  '>

        <input value={inputState} onChange={handleText} type="text" placeholder='Enter your link here' className='mt-10 bg-white  h-[40%] w-[90%] px-4 mb-20 outline-0' />
        <div onClick={handleSubmit} className='cursor-pointer absolute mt-9  bg-lime-400 h-[30%] lg:h-[20%] w-[16%] lg:w-[6%] left-[75%] lg:left-[90%] top-[30%] lg:-top-[15%]'></div>
        <div onClick={handleSubmit} className='cursor-pointer absolute mt-9  bg-lime-400 h-[14%] lg:h-[30%] w-[10%] lg:w-[10%] left-[84%] -top-[10%]  lg:left-[85%] lg:top-[36%]  '></div>
        <div onClick={handleSubmit} className='cursor-pointer mt-9 bg-lime-400 h-[50%] w-[24%] lg:w-[12%] z-10 flex justify-center items-center text-white text-xl pb-1 mainHeadFont'>HIT </div>
        
        </div>
      </div>
      
      {isShorted && 
         <div className='flex w-72 lg:w-124 h-28  overflow-hidden mainHeadFont shrink-0'>
        <div className=' bg-white  h-[40%] w-[83%] px-4 py-1  mb-20'>{result}</div>
        <div onClick={handleCopy} className='w-[17%] flex justify-center items-center h-[40%] text-white  bg-lime-500  cursor-pointer'>{copied?"copied!":"copy"}</div>
      </div>
      }
      {
        isShorted && <button onClick={downloadQr} className='bg-lime-500 p-2 shrink-0'>Download QR</button>
      }
       
       <ShortnerContext.Provider value={{deleteUrl}}>
         <Links urls={urls} fetch={fetchUrls} />
       </ShortnerContext.Provider>
    </div>
  )
}

export default Shortner