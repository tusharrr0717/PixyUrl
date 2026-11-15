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
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const[username,setUsername] =useState("");
  const[isLoading,setIsLoading]=useState(false)
  const[showAlert,setShowAlert]=useState(false)
  const navigate=useNavigate()
 

  function handleLogin(){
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
       console.log(data)
      if(data){
          console.log(data)
          setIsLoggedIn(true)
      }else{
        console.log(data)
          setIsLoggedIn(false)
      }
    }
      catch(err){
         console.log(err)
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
            let name = await res.text()
            setUsername(name)
            console.log(name)
       }finally{
             setIsLoading(false)
       }
      
   }
  
   const {contextSafe} = useGSAP()
   const enter =()=>{
    gsap.to('.textbg',{
      x:200,
      duration:1
    })
   }

   useGSAP(()=>{
    gsap.to('.svg1',{
      rotate:360,
      duration:12,
      repeat:-1,
      yoyo:true,
      ease:'power2.out'
      

    })
   })

     useEffect(() => {
      checkLogin();
    }, []);

    useEffect(() => {
      fetchUsername();
    }, [isLoggedIn]);


 

  return (
    <>
   
      <div className='h-screen w-screen bg-[#191919] flex justify-center  '>
        {isLoading&& <LoadingScreen/>}
        {showAlert&& <Alert good={false} msg="Please login to start"/>}
        <div className='w-[100%] flex h-12 md:h-16 ml-2 m-2 border-b-2 border-[#393939] '>
          <h1 onClick={()=>{navigate("/")}} className='mainHeadFont text-3xl ml-2 lg:text-5xl cursor-pointer text-white inline'>PixyUrl</h1>
          {isLoggedIn&& <button onClick={()=>{navigate("/shorten")}} className='ml-auto text-md text-white md:text-2xl cursor-pointer '>Shorten</button>}
          <button onClick={()=>{if(isLoggedIn){handleLogout()}else{handleLogin()}}} className='hover:bg-lime-500 cursor-pointer md:text-2xl text-sm text-white border-2 h-8 w-22 md:h-11 pb-2 md:w-32 ml-auto mr-4 md:mr-10 mt-1 transition-all duration-300'>{isLoggedIn?"Logout":"Login"}</button>
        </div>

        <div className='bg-white absolute mainHeadFont text-sm md:text-2xl w-[60%] md:w-[30%] text-center top-[12%]'>{!isLoggedIn?"Please login to short Link":`Hello ${username}! Welcome :)`}</div>
               
        <div className=''>
           <img src={svgpolygon} alt="" className='h-20 md:h-44  absolute md:top-[20%] top-[19%] left-[15%] md:left-[46%] z-50 svg1' />
          <div className=' text-white md:text-9xl text-7xl absolute z-20 mainContentFont box md:top-[30%] top-[28%] left-[12%] '><h1 className='bg-white text-black w-[88%] md:w-[60%]'>PixyUrl</h1> SHORT ANY URL!</div>
          <div className='absolute z-0 box  h-[36%] md:h-[68%]  w-[50%] md:w-[30%] top-[24%] md:top-[20%] left-[8%] bg-linear-to-b from-[#b6e61a] to-[#58dc00]'/>
          <div className='sbox absolute z-10 h-[12%] md:h-[22%] w-[28%] md:w-[13%] top-[26%] md:top-[26%] left-[50%] md:left-[35%]  bg-linear-to-b from-[#dd4cf7] to-[#c4801f]' />

        </div>
         <div className=' text-white  text-md md:text-3xl absolute md:left-[8%] top-[70%] text-center md:top-[92%]'>{"{ PixyUrl - A url shortner website for your long urls }"}</div>
        <div  onClick={navigateToShort}  className='text-white cursor-pointer text-3xl md:text-2xl absolute md:left-[45%] top-[86%] md:top-[62%] border-2 border-white h-14 md:h-12 py-1.5 md:py-1 text-center w-78 md:w-44 overflow-hidden '>Get Started</div>

      </div>
    
    </>
  )
}

export default Home