import React from 'react'

import img from "../../assets/Vector.png"
import trackImg from '../../assets/Track.png'
export default function Hero() {
  return (
  <>
  
  
   <section className="h-screen">
  <div
    className="container flex items-center  md:bg-contain bg-cover bg-no-repeat h-full min-h-screen"
    style={{ backgroundImage: `url(${img})` }}
  >
    <div className="flex flex-col h-full justify-around items-center text-center w-full">
      <div className="flex gap-x-4 justify-start items-center">
        <img src={trackImg} alt="Track" className="object-contain w-16" />
        <h1 className="font-bold text-4xl tracking-widest uppercase text-[#5180F6]">
          Round Rock{" "}
          <span className="font-medium tracking-widest text-[#5180F6] block">
            Trush Hauling
          </span>
        </h1>
      </div>

      <div className="flex flex-col items-center gap-y-5 max-w-md">
        <span className="bg-[#5180F6] text-white px-9 py-2 rounded-2xl">
          Experts
        </span>

        <span className="text-6xl font-extralight tracking-widest text-[#4F4F4F]">
          Lorem
        </span>
        <h1 className="text-6xl font-extrabold text-[#4F4F4F]">Lorem lorem</h1>
        <p className="text-gray-600 font-bold text-sm">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Deleniti
          eligendi qui recusandae omnis cumque cum similique ex modi amet quasi
          adipisci facere, at praesentium vitae odio assumenda libero nihil
          fugiat inventore iure reiciendis. Nulla laudantium id ipsa architecto
          ab eligendi nostrum dolore, quod totam soluta accusantium accusamus
          deleniti. Maiores, amet!
        </p>
      </div>

      <button className="bg-[#5180F6] text-white px-12 py-2 rounded-full hover:bg-[#3e68d6] transition-colors">
        Help Me
      </button>
    </div>
  </div>
</section>

  </>
  )
}
