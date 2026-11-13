import React, { useEffect } from 'react'
import { useNavigate } from 'react-router';

function Protected(props) {
    const {Component}= props;
     const navigate = useNavigate()
  useEffect(()=>{
    async function checkLogin() {
       try{
         let res = await fetch("https://pixyurl.onrender.com/api/appuser/me",{
            method:"GET",
            credentials:"include"
        })
        let data = await res.json()

       

        if(!data){
            navigate('/')
        }
       }catch(e){
        navigate('/')
       }
    }
    checkLogin()
  })

  return (
    <div>
        <Component/>
    </div>
  )
}

export default Protected