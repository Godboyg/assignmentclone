import React from 'react'

type props = {
    img: string , 
    heading: String,
    text: String,
    name: String
}

function LastCom({ img , heading , text , name }: props) {
  return (
    <div className='lg:w-[24vw] md:w-[45vw] sm:w-full w-full relative h-[42vh] rounded-md bg-[#E9F7FA]'>
        <div className="absolute left-0 -top-10">
            <img src={img} alt="" className='h-26 w-20'/>
        </div>
        <div className="absolute top-5 left-20 w-[70%]">
           <h2 className='font-bold text-start'>{heading}</h2>
           <div className="flex items-center gap-0.5 mt-2">
              <img src="/star.png" alt="" className='h-4 w-4'/>
              <img src="/star.png" alt="" className='h-4 w-4'/>
              <img src="/star.png" alt="" className='h-4 w-4'/>
              <img src="/star.png" alt="" className='h-4 w-4'/>
              <img src="/star.png" alt="" className='h-4 w-4'/>
           </div>
           <div className="text-start">
            <p className='text-gray-600 lg:text-[1.1vw] text-[2.3vw] mt-2'>{text}</p>
           </div>
        </div>
        <div className="absolute bottom-4 left-10">
            {name}
        </div>
    </div>
  )
}

export default LastCom
