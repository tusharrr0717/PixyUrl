import { useState,useRef } from 'react'
import Home from './Home.jsx'
import Shortner from './Shortner.jsx'
import './App.css'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react';
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import {ScrollSmoother} from 'gsap/ScrollSmoother'
import { Routes, Route, Link } from "react-router";
import UnProtected from './UnProtected.jsx'
import Protected from './Protected.jsx'



function App() {
  
  return (
    <>
    
     <Routes>
        <Route path='/' element={<UnProtected/>}/>
        <Route path='/shorten' element={<Protected Component={Shortner} />}/>
     </Routes>
    </>
    
 
    
    
  )
}

export default App
