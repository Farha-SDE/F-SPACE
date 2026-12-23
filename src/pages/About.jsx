
import React from 'react'
import CharacterScene from '../components/three/CharacterScene'
import PlayerStats from "../components/PlayerStats";

function About() {
  return (
    <main className="min-h-screen bg-[#080B16] text-white pt-28 px-6">

      <div className="max-w-7xl mx-auto">

        
        <p className="text-cyan-400 tracking-[5px] text-sm">
          F-SPACE // CHARACTER DATABASE
        </p>

        <h1 className="text-4xl md:text-6xl font-black mt-4">
          PLAYER <span className="text-purple-500">PROFILE</span>
        </h1>

        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-10">

          
          <div className="border border-purple-500/40 rounded-xl p-6">
            <p className="text-cyan-400 text-xs tracking-widest">
              PLAYER ID // 001
            </p>

            <h2 className="text-3xl font-bold mt-4">
              FARHA NAAZ
            </h2>

            <p className="text-purple-400 mt-2">
               Full-Stack Developer
            </p>

            <p className="text-gray-400 mt-6 leading-relaxed">
              A developer in progress, driven by curiosity,
              creativity and the excitement of turning ideas
              into interactive digital experiences.
            </p>
            <PlayerStats/>
          </div>

          
       <div className="border border-cyan-500/40 rounded-xl overflow-hidden w-full h-[500px] flex items-center justify-center">
  <CharacterScene />
</div>   
          <div className="border border-purple-500/40 rounded-xl p-6">
            <p className="text-cyan-400 text-xs tracking-widest">
              PLAYER INFORMATION
            </p>

            <div className="mt-6 space-y-6">

              <div>
                <p className="text-gray-500 text-xs">EDUCATION</p>
                <p className="font-semibold mt-1">B.Tech</p>
              </div>

              <div>
                <p className="text-gray-500 text-xs">BRANCH</p>
                <p className="font-semibold mt-1">
                  Computer Science & Engineering
                </p>
              </div>

              <div>
                <p className="text-gray-500 text-xs">
                  GRADUATION
                </p>
                <p className="font-semibold mt-1">2030</p>
              </div>

              <div>
                <p className="text-gray-500 text-xs">
                  STATUS
                </p>
                <p className="text-green-400 font-semibold mt-1">
                  ● LEARNING & BUILDING
                </p>
              </div>

            </div>
          </div>

        </div>
      </div>

    </main>
  )
}

export default About
