import React from 'react'

type props = {
    img: string,
    heading: String,
    subHeading: String,
    text: String
}

function Com({ img , heading , subHeading , text }: props) {
  return (
    <div className='h-screen w-full flex items-center justify-center'>
      <div className="lg:w-[70%] w-full h-full flex flex-col lg:flex-row items-center justify-between gap-8">
        <div className="lg:h-[40vh] h-[30vh] w-[80%] lg:w-[50%] flex items-center justify-center">
            <div className="h-full w-[90%]">
                <img src={img} alt="" className='lg:-mt-15'/>
            </div>
        </div>
        <div className="lg:w-[50%] w-[80%]">
            <div className="">
                <h1 className='font-bold text-2xl'>{heading}</h1>
                <p className='font-semibold'>{subHeading}</p>
            </div>
            <div className="mt-10 text-gray-700">
                <p>{text}</p>
            </div>
            <div className="mt-10">
                <div className="flex hover:cursor-pointer border border-blue-500 gap-1 text-blue-500 items-center justify-center h-8 w-36">
                    <p>Learn</p>
                    <p>More</p>
                </div>
            </div>
        </div>
      </div>
    </div>
  )
}

export default Com