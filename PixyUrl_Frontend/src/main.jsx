import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from "react-router";
import App from './App.jsx'
import { ReactLenis } from 'lenis/react'
import 'lenis/dist/lenis.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
       <ReactLenis root >
          <App />
       </ReactLenis>
    </BrowserRouter>
    
  </StrictMode>,
)
