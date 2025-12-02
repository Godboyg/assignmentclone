import React from 'react'

type props = {
    img: string,
    text: String
}

function SmallBox({ img , text }: props) {
  return (
      <div className="flex gap-3">
            <div className="text-black flex flex-col items-center gap-2">
              <img src={img} alt="" className='object-cover h-12 w-12' />
              <p className='text-blue-500'>{text}</p>
            </div>
    </div>
  )
}

export default SmallBox
