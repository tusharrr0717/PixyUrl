import React, { useEffect, useState } from 'react';
import gsap from 'gsap'
import { useGSAP } from '@gsap/react';
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import Loader from './Loader';
import Links from './Links';
import { useNavigate } from 'react-router';
import backbtn from './assets/backbtn.png'



gsap.registerPlugin(useGSAP,ScrollTrigger)
function Shortner() {
  const [inputState,setInputState] = useState("");
  const [isLoading,setIsLoading] = useState(false);
  const [result,setResult] = useState("")
  const [isShorted,setIsShorted] = useState(false)
  const [urls,setUrls] = useState([]);
  const [isLoggedIn,setIsLoggedIn]= useState(false);
  const [copied, setCopied] = useState(false);
  const navigate = useNavigate();
   const [open, setOpen] = useState(false)


 async function getCsrfToken() {
  const res = await fetch("https://pixyurl.onrender.com/api/appuser/csrf", {
    credentials: "include",
  });
  const data = await res.json();
  return data.token;
}

async function handleCopy() {
  fetchUrls()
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
        let res =  await fetch("https://pixyurl.onrender.com/api/appuser/me",{
        credentials:"include"
      })
      let data = await res.json()
     
      if(data){
          setIsLoggedIn(true)
      }else{

        setIsLoggedIn(false)
        navigate("/")
      }
      
      }catch(err){
        console.log(err)
        setIsLoggedIn(false)
        navigate("/")
      }
  }

async function fetchUrls(){
          checkLogin()
         
          setIsLoading(true)
          let res = await fetch("https://pixyurl.onrender.com/api/url/getAll",{
            method:"GET",
            credentials:"include"
          })
          let data = await res.json()

         
           setIsLoading(false)
          setUrls(data);
          
}
useEffect(() => {
  fetchUrls();
}, []);

  function handleText(e){
     setInputState(e.target.value)
  
  }

    function getCookie(name) {
  return document.cookie
    .split("; ")
    .find(row => row.startsWith(name + "="))
    ?.split("=")[1];
}
const token = getCookie("XSRF-TOKEN");
 
  async function handleSubmit(){
    if(!isValidUrl(inputState)){
      return;
    }
    const token = await getCsrfToken()
    setIsLoading(true)
    let res = await fetch("https://pixyurl.onrender.com/api/url/shorten",{
      method:"POST",
      headers:{
        'Content-Type':'application/json',
        "X-XSRF-TOKEN": token,
      },
      body:JSON.stringify({longUrl:inputState}),
      credentials:"include"
    })

    let data =await res.text()
    
    setIsShorted(true)
    setInputState("")
    setResult(data)
    setIsLoading(false)
  }
  const isValidUrl = (text) => {
    try {
    const url = new URL(text)
    return url.protocol === 'http:' || url.protocol === 'https:'
    } catch {
    return false
    }
   }
   const navigateToShort=()=>{

              navigate("/shorten")
            
   }

  useGSAP(()=>{
    ScrollTrigger.create({
      trigger:'.cards',
      scrub:2,
      
    })
  })
 
  return (
    <div  className='bg-[#191919] h-screen w-screen flex justify-center items-center overflow-x-hidden flex-col' >
      <div className='bg-[#191919] border-b border-gray-600 w-[95%]  mb-auto'>
        <div className='flex items-center justify-between py-2 '>

         
          <div className='mainHeadFont text-3xl md:text-5xl text-white overflow-y-hidden'>PixyUrl</div>

          
          <div className='hidden md:flex space-x-10 text-xl text-gray-300 navHeadFont'>
            <div onClick={backToHome} className='cursor-pointer hover:text-white  duration-300 ease-in-out border-0 hover:border-b-3 border-white  p-1 flex'> <img  src={backbtn} alt="" className='h-7'/> Back To Home</div>
            {isLoggedIn && <div onClick={navigateToShort} className='cursor-pointer hover:text-white  duration-300 ease-in-out border-0 hover:border-b-3 border-white p-1'>SHORTNER</div>}

          </div>

          
          <div className='flex items-center gap-3'>
         

            
            <button
              onClick={() => setOpen(!open)}
              className='md:hidden text-white text-3xl w-8'
              aria-label='Toggle menu'
            >
              {open ? '✕' : '☰'}
            </button>
          </div>
        </div>

        
        {open && (
          <div className='md:hidden flex flex-col gap-4 pb-4 pt-2 text-gray-300 text-lg navHeadFont fixed bg-[#191919]'>
            <div onClick={backToHome} className='flex' ><img src={backbtn} alt="" className='h-7' />Back to Home</div>
            {isLoggedIn && <div onClick={navigateToShort} className='ml-7' >SHORTNER</div>}
    
          </div>
        )}
      </div>
      

      <h1 className=' text-2xl lg:text-6xl mainHeadFont text-white overflow-hidden'>SHORT YOUR LINKS HERE! </h1>
      
      <div className='relative'>
        <div className='flex w-72 lg:w-124 h-28  overflow-hidden  '>
        <input value={inputState} onChange={handleText} type="text" placeholder='Enter your link here' className='mt-10 bg-white  h-[40%] w-[90%] px-4 mb-20 outline-0' />
        <div onClick={handleSubmit} className='cursor-pointer absolute mt-9  bg-lime-400 h-[30%] lg:h-[20%] w-[16%] lg:w-[6%] left-[75%] lg:left-[90%] top-[30%] lg:-top-[15%]'></div>
        <div onClick={handleSubmit} className='cursor-pointer absolute mt-9  bg-lime-400 h-[14%] lg:h-[30%] w-[10%] lg:w-[10%] left-[84%] -top-[10%]  lg:left-[85%] lg:top-[36%]  '></div>
        <div onClick={handleSubmit} className='cursor-pointer mt-9 bg-lime-400 h-[50%] w-[24%] lg:w-[12%] z-10 flex justify-center items-center text-white text-xl pb-1 mainHeadFont'>HIT </div>
      </div>
      </div>
      
       {
        isLoading &&<Loader/>
       }

      {isShorted && <div className='flex w-72 lg:w-124 h-28  overflow-hidden mt-5 mainHeadFont'>
        <div className=' bg-white  h-[40%] w-[90%] px-4 py-2  mb-20'>{result}</div>
        <div onClick={handleCopy} className='w-[18%] flex justify-center items-center h-[40%] text-white  bg-lime-500  cursor-pointer'>{copied?"copied!":"copy"}</div>
      </div>}

      <Links urls={urls} fetch={fetchUrls}/>

    </div>
  )
}

export default Shortner