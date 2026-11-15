import './Home.css'
import svgpolygon from './assets/svg-polygon.png'
import svgseptagon from './assets/svg-septagon.png'
import arrow from './assets/Path.png'
import gsap from 'gsap'
import {useGSAP} from '@gsap/react'
import { useEffect, useRef,useState } from 'react'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import {ScrollSmoother} from 'gsap/ScrollSmoother'
import { useNavigate } from 'react-router'
import LoadingScreen from './LoadingScreen'
import Alert from './Alert'
 
  gsap.registerPlugin(ScrollTrigger,useGSAP,ScrollSmoother)

function Home() {
  const [open, setOpen] = useState(false)
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const[username,setUsername] =useState("");
  const[isLoading,setIsLoading]=useState(false)
  const[showAlert,setShowAlert]=useState(false)
  const main =useRef(null)
  const navigate=useNavigate()
  const textbg =useRef()

  function handleClick(){
      window.location.href="https://pixyurl.onrender.com/oauth2/authorization/google";
     
  }

  async function getCsrfToken() {
      const res = await fetch("https://pixyurl.onrender.com/api/appuser/csrf", {
                   credentials: "include",
                  });
      const data = await res.json();
      return data.token;
  }


  async function handleLogout() {
     if(!confirm("are you sure? logout?")){
        return
      
      }

     setIsLoading(true)

     const token = await getCsrfToken()
     try{
      await fetch("https://pixyurl.onrender.com/logout", {
             method: "POST",
             headers: {
                   "X-XSRF-TOKEN": token,
             },
            credentials: "include",  
      })
      }finally{
        setIsLoading(false) 
      }
      window.location.href = "/" 
     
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
      }
    }
      catch(err){
          setIsLoggedIn(false)
      }
      finally{
        setIsLoading(false)
      }
  }
  
  function navigateToShort(){
    if(!isLoggedIn){
      setShowAlert(true)
      setTimeout(()=>{
        setShowAlert(false);
      },5000)
      return
    }
    navigate('/shorten')
    
  }
  async function fetchUsername() {
    setIsLoading(true)
       if(!isLoggedIn){
        return
       }
       try{
           let res = await fetch("https://pixyurl.onrender.com/api/appuser/getuser",{
                     method:"GET",
                     credentials:"include"
                    })
            setUsername(res.text())
       }finally{
             setIsLoading(false)
       }
      
   }

  
useEffect(() => {
  checkLogin();
}, []);

useEffect(() => {
  fetchUsername();
}, [isLoggedIn]);


  const {contextSafe} = useGSAP();
  const enter = contextSafe((e)=>{
     gsap.to(".textbg",{
       y:-130,
       duration:1,
       ease:'power2.out'
     })
  })

  const leave = contextSafe((e)=>{
     gsap.to(".textbg",{
       y:100,
       duration:1,
     })
  })

  useGSAP(() => {


    gsap.from('.box', {
      duration: 1,
      x:-500,
      ease: 'power2.out',
      });
      
      gsap.from('.svg1',{
        opacity:0,
        duration: 1,
        y:-100
      })

      gsap.from('.svg2',{
        opacity:0,
        duration: 1,
        y:100
      })

      gsap.from('.sbox',{
        opacity:0,
        duration: 1,
        x:200
      })

      gsap.to('.svg1',{
        rotation: 360,
        repeat: -1,
        yoyo: true,
        duration: 10,
        ease: 'power2.inOut',
      })
      
      gsap.from('.svg2',{
        rotation: 360,
        yoyo: true,
        duration:2,
        ease: 'power2.inOut',
        scrollTrigger:{
          trigger:'.svg2',
          start:'top bottom',
          scrub:2
        }
      })

      gsap.from('.txtanim',{
        y: 100,
        opacity: 0,
        duration: 1,
        stagger: 0.1,
        ease: 'power1.out',
      })
  },)


  return (
    <div ref={main} className='grid lg:grid-rows-[auto_1fr_auto] min-h-[60vh] bg-[#191919] justify-items-center overflow-x-hidden'>
      
      {isLoading&&<LoadingScreen/>}
      {showAlert && <Alert msg="Please login before continue" good={false}/>}

      <div className='bg-[#191919] border-b border-gray-600 w-[95%] fixed z-20'>
        <div className='flex items-center justify-between py-2 '>
          <a href="https://pixy-url-xi.vercel.app/"><div className='mainHeadFont text-3xl md:text-5xl text-white overflow-y-hidden'>PixyUrl</div></a>
          <div className='hidden md:flex space-x-10 text-xl text-gray-300 navHeadFont'>
            <div className='cursor-pointer hover:text-white  duration-300 ease-in-out border-0 hover:border-b-3 border-white  p-1'>HOME</div>
            {isLoggedIn && <div onClick={navigateToShort} className='cursor-pointer hover:text-white  duration-300 ease-in-out border-0 hover:border-b-3 border-white p-1'>SHORTNER</div>}
          </div>
          <div className='flex items-center gap-3'>
           {isLoggedIn?<button onClick={handleLogout} className='border-2 border-white delay-75 duration-500 ease-in-out hover:bg-lime-500 cursor-pointer  text-white font-bold  h-10 w-24 md:w-28 navHeadFont text-lg'>
              Logout
            </button>:<button onClick={handleClick} className='border-2 border-white delay-75 duration-500 ease-in-out hover:bg-lime-500 cursor-pointer  text-white font-bold  h-10 w-36 md:w-38 navHeadFont text-lg'>
              Login with Google
            </button> }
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
            <div >HOME</div>
            {isLoggedIn && <div onClick={navigateToShort} >SHORTNER</div>}
          </div>
        )}
      </div>
      {!isLoggedIn? <div className='text-black px-4 mainHeadFont text-sm lg:text-xl lg:mt-0 mt-12 overflow-y-hidden absolute top-20 bg-white'>Please login to perform shortening ;(</div>:
      <div className='text-black px-4 mainHeadFont text-md lg:text-xl mt-10 overflow-y-hidden absolute  top-10 bg-white'>Hello {username}! welcome to the site :) </div>}
      <div className='w-full flex items-center justify-center px-1 md:p-4 ml-10 mt-32 lg:mt-10 '>
        <div className='@container w-full  '>
        
          <div className='relative aspect-[947/455] scale-105 md:scale-100 overflow-y-hidden'>

            <div className='absolute z-0 box left-[1.9%] top-[9.7%] w-[29%] h-[78.7%] bg-linear-to-b from-[#b6e61a] to-[#58dc00]' />

            <div className='sbox absolute z-10 left-[28.7%] top-[12.7%] w-[13.5%] h-[30.5%] bg-linear-to-b from-[#dd4cf7] to-[#c4801f]' />

            <img src={svgpolygon} alt='' className='svg1 absolute z-10 left-[8%] top-[1%] w-[9%] ' />

            <img src={svgseptagon} alt='' className='svg2 absolute z-10 left-[24.5%] top-[75%] w-[12%] ' />
            <div onClick={navigateToShort} onMouseEnter={enter}  onMouseLeave={leave}  className='lg:block hidden cursor-pointer absolute z-10 left-[40%] lg:left-[41.5%]  flex-col top-[68%]  w-[28%] lg:w-[16%] overflow-hidden border-2 h-8 lg:h-16 flex text-white text-sm lg:text-[180%] mainHeadFont'>
                    <div  className=' h-[100%] w-[100%] bg-lime-400 top-15  absolute shrink-0 textbg  '></div>
                    <p className='shrink-0 h-[100%] w-[100%] absolute top-0 m-1  md:mx-4 '>Get Started</p>
            </div>
            <h1 className='txtanim mainContentFont absolute z-20 left-[4%] top-[17%] text-[9cqw] leading-none overflow-y-hidden'>
              <span className='text-black '>PixyUrl</span>
              <span className='text-white '>-SHORT</span>
            </h1>
           
            <h1 className='overflow-y-hidden txtanim mainContentFont absolute z-20 left-[41.5%] top-[43%] text-[9cqw] leading-none whitespace-nowrap text-white'>
              ANY URL!
            </h1>

          </div>
        </div>
      </div>
    
      <div className='flex flex-col md:flex-row items-center justify-between gap-3 text-white  md:text-3xl w-full p-3 md:px-5'>
        <p className='z-10 navHeadFont text-center md:text-left mb-8 overflow-y-hidden'>
          {"{ PixyUrl -- A url shortner website for your long urls }"}
        </p>
      </div>
      <div onClick={navigateToShort} onMouseEnter={enter}  onMouseLeave={leave}  className='lg:hidden block cursor-pointer absolute z-10 left-[27%]   flex-col top-[52%]  w-[52%]  overflow-hidden border-2 h-12  flex text-white text-xl  mainHeadFont'>
                    <div  className=' h-[100%] w-[100%] bg-lime-400 top-15  absolute shrink-0 textbg  '></div>
                    <p className='shrink-0 h-[100%] w-[100%] absolute top-0 m-2  mx-8 '>Get Started</p>
            </div>
      
    </div>
  )
}

export default Home