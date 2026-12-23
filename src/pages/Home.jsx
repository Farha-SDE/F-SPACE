import React from 'react'
import { BrowserRouter } from 'react-router-dom'
import heroVideo from '../assets/hero-video.mp4'
import MissionCards from '../components/MissionCards'

function Home() {
  return (
<>
    <section className="relative min-h-screen w-full overflow-hidden">
<video 
autoPlay
muted
loop
playsInline
className='absolute inset-0 w-full h-full object-cover'
>
    <source src={heroVideo} type='video/mp4'/>
</video>

  <div className="absolute inset-0 bg-[#080B16]/65"></div>

  <div  className="relative z-10 min-h-screen flex flex-col items-center justify-center text-center px-6" >
    <p className='text-cyan-400 tracking-[5px] text-sm mb-5'>
        Welcome To My Digital World
    </p>

    <h1 className='text-5xl md:text-7xl font-black tracking-wider'>
        BEYOND THE 
        <span className="block text-purple-400">
            ORDINARY
        </span>
    </h1>

    <p className="text-gray-300 mt-6 max-w-xl text-base md:text-lg">
        Exploring technology, building experiences,
          and turning ideas into reality.
    </p>

    <button className="mt-9 px-10 py-4 border border-cyan-400 text-cyan-300 font-bold tracking-widest hover:bg-cyan-400 hover:text-black transition-all duration-300">
        START EXPERIENCE
    </button>
  </div>
  
    </section>
    <MissionCards/>
     </>

    
  )
}

export default Home
