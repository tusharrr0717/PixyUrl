import React from 'react'
import Cards from './Cards'
import gsap from 'gsap'
import { ScrollToPlugin } from 'gsap/ScrollToPlugin'
import { useRef ,useEffect} from 'react'
import {v4} from 'uuid'

gsap.registerPlugin(ScrollToPlugin)

function Links(props) {

   const ref = useRef(null)
  const target = useRef(0) 

  useEffect(() => {
    const el = ref.current
    const handleWheel = (e) => {
      const max = el.scrollWidth - el.clientWidth

      if (!gsap.isTweening(el)) {
        target.current = el.scrollLeft
      }
      const next = target.current + e.deltaY
      if ((next < 0 && el.scrollLeft <= 0) || (next > max && el.scrollLeft >= max - 1)) {
        return
      }
      e.preventDefault()
      target.current = Math.max(0, Math.min(next, max))
      gsap.to(el, {
        scrollTo: { x: target.current },
        duration: 0.6,
        ease: 'power3.out',
        overwrite: true,
      })
    }
    el.addEventListener('wheel', handleWheel, { passive: false })
    return () => el.removeEventListener('wheel', handleWheel)
  }, [])

  

  return (
   <div ref={ref} className='scrollbar-none    m-10 flex h-84  w-[80%] z-20  items-center gap-6 cards  overflow-y-hidden '>
        {props.urls.map((url)=>{
            let urlTitle="Link"
            if(url.urlTitle){
                 urlTitle = url.urlTitle.slice(0,15)
            }
            return <Cards data={url} fetch={props.fetch} key={v4()}/>
        })}
    </div>
  )
}

export default Links