import React from 'react'
import gym_man from "public/gym-man-image.png"
import Image from "next/image";


function Hero() {
  return (
    <div>
        Hero

        {/* 
            we use Image compoent to display components
            - It is very highly optimized(make loading the image faster) compoent created to display Image in Next.js 
            - Documentation: https://nextjs.org/docs/pages/api-reference/components/image 
        */}
        <Image src={gym_man} fill alt="Gym Image" style={{objectFit:"cover"}}/>

        {/* 
            - fill is boolen attribute. When you only write "fill" that is consider as "fill={true}" it's react feature not Next.js feature
            - fill is prop that prevent the image from expand to the size of parent element
        */}
        
    </div>


  )
}

export default Hero