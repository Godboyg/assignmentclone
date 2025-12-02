import React from 'react'

type props = {
    img: string,
    text: String,
    star: string
}

function ShopBox({ img , text , star}: props) {
  return (
    <div className='sm:h-[40vh] sm:w-[15vw] md:h-[50vh] md:w-[18vw]
     lg:h-[70vh] lg:w-[22vw] flex flex-col gap-5 items-center'>
      <div className="w-full h-[45vh] flex items-center justify-center bg-[#F4F6FA]">
        <div className="w-full">
            <img src={img} alt="" className='h-full w-full object-cover'/>
        </div>
      </div>
      <div className="">
        <p className='font-bold ml-2'>{text}</p>
        <div className="mt-3 flex">
            <img src={star} alt="" />
            <img src={star} alt="" />
            <img src={star} alt="" />
            <img src={star} alt="" />
            <img src={star} alt="" />
        </div>
      </div>
      <div className="">
        <div className="text-[#1A69BE] hover:cursor-pointer border flex items-center justify-center gap-2
         h-8 w-30 border-[#1A69BE]">
            <p>Shop</p>
            <p>Now</p>
        </div>
      </div>
    </div>
  )
}

export default ShopBox
