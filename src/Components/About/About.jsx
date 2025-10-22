import React from 'react'
import img from '../../assets/Rectangle.png'
import img2 from '../../assets/2374e1aafd6f05b7e4f0277ac5571d9a15a12ddb.png'
import img3 from '../../assets/Vector2.png'

export default function About() {
  return (
  <>
<section>
  <div
    className="w-full min-h-screen my-5 bg-cover bg-center"
    style={{ backgroundImage: `url(${img})` }}
  >
    <div className="container">
      <div className="w-full md:flex flex-wrap h-full">
 <div className='md:w-1/3 w-full flex flex-col justify-center items-end md:text-right text-center '>
  <div className=' md:relative md:left-1/5 '>
   <h1 className='text-white text-5xl font-bold mb-6 '>About Us</h1>
    <p className='text-white max-w-md mb-8 '> Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an </p>
     <div className='flex md:justify-end justify-center '>
       <img src={img2} className='w-[300px] h-auto rounded-lg shadow-lg' alt="Trash bags" />
        </div>
         </div> 
         </div>

        {/* Right side */}
        <div
          className="md:w-2/3 w-full bg-cover  relative  md:bottom-2 z-30"
          style={{ backgroundImage: `url(${img3})` }}
        >
          <div className="flex flex-col items-center justify-center p-12 min-h-screen">
            <h1 className="text-white text-5xl font-bold mb-6">Where</h1>
            <p className="text-white text-center max-w-md leading-relaxed">
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry. Lorem Ipsum has been the industry's standard dummy text
              ever since the 1500s, when an unknown printer took a galley of
              type and scrambled it to make a type specimen book.
            </p>

            <button className="bg-yellow-400 text-gray-800 font-bold px-10 py-3 rounded-full mt-8 hover:bg-yellow-500 transition-colors">
              Help Me
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

  
  </>
  )
}
