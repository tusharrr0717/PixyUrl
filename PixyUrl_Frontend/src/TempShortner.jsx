import React from 'react'

function TempShortner() {
  return (
    <div className='w-screen bg-[#191919] overflow-x-hidden flex flex-col justify-center items-center mainHeadFont '>

        <div className='w-[100%] h-12 border-b-2 border-gray-400 '></div>
        <h1 className=' text-white text-xl md:text-5xl mt-10 my-5'>Shorten Your Url Here</h1>
        <div className='bg-[#282828] flex  flex-col items-center w-[90%] md:w-[60%]  text-white'>
            <div className=' w-[100%] flex justify-center my-6'>
                <input type="text" name="" id="" className='h-12 border-2 w-[70%]  border-0 border-white outline-0 p-3 ' placeholder='Put your url here...' />
                <button className='bg-lime-500 p-2 h-12   '>Shorten</button>
            </div>
            <h1 className='text-3xl '>Your Short Url</h1>
            <div className='w-[100%] flex flex-col items-center'>
                <div className='w-[100%] flex justify-center my-4'>
                  <input type="text" name="" id="" className='h-12 border-2 w-[70%]  border-0 border-white outline-0 p-3 ' placeholder='Put your url here...' />
                  <button className='bg-lime-500 p-2 h-12  w-21 '>Copy</button>
                </div>
                <button className='text-xl border-2 p-2 my-2 w-44'>Download Qr</button>

            </div>

        </div>
       
    </div>
  )
}

export default TempShortner