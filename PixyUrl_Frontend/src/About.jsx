import React from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import './About.css'

gsap.registerPlugin(useGSAP,ScrollTrigger)

function About() {
 let width = window.innerWidth;
    useGSAP(()=>{
        gsap.to(".marquee",{
            x:-width,
            duration:10,
           
            ease:'none',
            scrollTrigger:{
                trigger:'.marquee',
                start:"top bottom",
                scrub:2
            }
          
        })
    })
  return (
    <div className='w-screen bg-[#191919]  items-center'>
       <div className='relative top-0  md:h-12  w-screen bg-white flex gap-24   marqueeFont italic text-xl overflow-x-hidden '>
         <div className='marquee flex items-center gap-12 lg:gap-24  '>
            <div>PixyUrl</div>
            <div>PixyUrl</div>
            <div>PixyUrl</div>
            <div>PixyUrl</div>
            <div>PixyUrl</div>
            <div>PixyUrl</div>
            <div>PixyUrl</div>
            <div>PixyUrl</div>
            <div>PixyUrl</div>
        </div>
          <div className='marquee flex items-center gap-12 lg:gap-24'>
            <div>PixyUrl</div>
            <div>PixyUrl</div>
            <div>PixyUrl</div>
            <div>PixyUrl</div>
            <div>PixyUrl</div>
            <div>PixyUrl</div>
            <div>PixyUrl</div>
            <div>PixyUrl</div>
            <div>PixyUrl</div>
        </div>
       
       </div>
     <div className='flex flex-col items-center  text-white '>
         <h1 className='text-white mainContentFont text-2xl md:text-4xl my-12 lg:mt-30'>What is PixyUrl?</h1>
      <p className='text-white text-xl lg:text-2xl  text-center mx-16'>PixyUrl is a simple URL shortener that turns long, messy links into short, clean ones.</p>
      <p className='text-white text-xl lg:text-2xl  text-center mx-16 md:block hidden'> Long links are hard to share. They look untidy in messages, break in chats, and are difficult to remember. PixyUrl fixes this in a few seconds.
        Just paste your link, click a button, and get a short link that is ready to share. You can send it to friends, post it on social media, or add it to your notes and documents.
        Signing in is quick and easy with your Google account, so there is no new password to remember. Once you are logged in, you get your own shortener page where you can create your links in one place.
        PixyUrl is made to be fast, simple, and easy to use for everyone, with no confusing steps and no clutter.</p>
 
 <h2 className='mainContentFont text-2xl md:text-4xl text-center mb-6  mt-32 '>Features</h2>

  <div className='grid gap-6 md:grid-cols-2 w-[90%]'>

    <div className='bg-[#242424] rounded-xl p-6'>
      <h3 className='text-xl font-bold mb-2'>Easy Login</h3>
      <p>
        Sign in with your Google account in one click. No new password to remember.
        Your links stay private, so only you can see and manage them.
      </p>
    </div>

    <div className='bg-[#242424] rounded-xl p-6'>
      <h3 className='text-xl font-bold mb-2'>Link Shortening</h3>
      <p>
        Paste any long link and get a short, clean one in seconds. Share it in chats,
        social media, emails, and documents.
      </p>
    </div>

    <div className='bg-[#242424] rounded-xl p-6'>
      <h3 className='text-xl font-bold mb-2'>Click Counter</h3>
      <p>
        See how many times each link has been clicked. This helps you know which
        links people are really using.
      </p>
    </div>

    <div className='bg-[#242424] rounded-xl p-6'>
      <h3 className='text-xl font-bold mb-2'>Link Management</h3>
      <ul className='list-disc list-inside'>
        <li>View all the links you created</li>
        <li>Copy a short link quickly</li>
        <li>Delete links you no longer need</li>
      </ul>
           </div>

        </div>
     </div>
     <div className=' h-38 w-screen  mt-20 bg-linear-to-r from-70% flex-col gap-3  from-lime-500 via-35%  to-yellow-400 flex justify-center navHeadFont text-white items-center'>
       <h1 className='text-2xl lg:text-4xl'>Connect with Me </h1>
       <div className='flex text-sm lg:text-xl items-center '>
        <img src="https://img.icons8.com/?size=100&id=ZOFC5nSr215Y&format=png&color=FFFFFF" alt="" className='h-8 mr-1' />
        <a href="https://instagram.com/domixstudios" target='_blank'><p><b> @domixstudios</b></p></a>
        <img src="https://img.icons8.com/?size=100&id=38158&format=png&color=FFFFFF" alt="" className='h-8 ml-4 mr-1' />
        <a href="mailto:tushar930000@gmail.com?subject=Website Inquiry[PixyUrl]" target='_blank'><p><b>tushar930000@gmail.com</b></p></a>
       </div>
       <p className='text-lg'>Thanks for visiting!</p>
     </div>
     <div className='h-8 bg-[#191919] w-screen text-[#484848] flex justify-center'>©2026 PixyUrl. All rights reserved.</div>
    </div>
  )
}

export default About