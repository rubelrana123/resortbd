import React from 'react'
import Image from 'next/image'

export default function WhyBookWithUs() {
  return (
    <section className='px-5   sm:px-8 lg:px-[7vw]'>

 <div className='grid grid-cols-1 md:grid-cols-2 gap-8 my-16'>
        {/* 2 image  */}
<Image
  src="https://resortsbd.com/upload/slider/1779172385_slider.jpg"
  alt="why book with us"
  width={500}
  height={500}
  unoptimized
  className="w-full h-auto rounded-lg"
/>
 
 <Image
  src="https://resortsbd.com/upload/slider/1779172385_slider.jpg"
  alt="why book with us"
  width={500}
  height={500}
  unoptimized
  className="w-full h-auto rounded-lg"
/>           
    </div>
    </section>
  )
}
