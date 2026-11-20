import Shortner from './Shortner.jsx'
import './App.css'
import { Routes, Route, Link } from "react-router";
import UnProtected from './UnProtected.jsx'
import Protected from './Protected.jsx'
import TempShortner from './TempShortner.jsx'

function App() {
  
  return (
    <>
     
     <Routes>
        <Route path='/' element={<UnProtected/>}/>
        <Route path='/shorten' element={<Protected Component={Shortner} />}/>
        <Route path='/temp' element={<TempShortner/>}/>
     </Routes>
    </>
    
  )
}

export default App
