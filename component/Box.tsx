import React from 'react'

type props = {
    imge?: string,
    text: String,
    para: String
}

function Box({ imge , text, para}: props) {
  return (
    <div className='lg:h-[38vh] md:h-[30vh] h-[45vh] lg:min-w-[18vw] min-w-[40vw] bg-[#EDF9F6] rounded-md p-5 flex flex-col
    justify-around'>
        <div className="h-8 w-8 rounded-full flex items-center justify-center bg-[#855FCE]">
            <img src={imge} alt="" className='h-6 w-6'/>
        </div>
        <div className="font-bold lg:text-[1.1vw] md:text-[3vw] text-[3.5vw]">
            {text}
        </div>
        <div className="text-[1vw] inline-block ">
           <p className='whitespace-normal lg:text-[1.1vw] md:text-[1.8vw] sm:text-[1.5vw] text-[2.5vw]'>{para}</p>
        </div>
        <div className="w-full hover:cursor-pointer lg:text-[1vw] md:text-[1.8vw] sm:text-[2vw] text-[2.5vw] flex items-center justify-center text-white
         bg-linear-to-r from-[#3A8EF6] to-[#6F3AFA] rounded-2xl py-1">
            Buy now
        </div>
    </div>
  )
}

export default Box
