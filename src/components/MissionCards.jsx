import React from 'react'
import { NavLink } from 'react-router-dom'
import profileImage from '../assets/profile.webp'
import projectsImage from '../assets/projects.webp'
import inventoryImage from '../assets/inventory.webp'
import contactImage from '../assets/contact.webp'
import heroVideo from '../assets/hero-video.mp4'

function MissionCards() {
  const missionCards = [
    {
      name: 'Player Profile',
      path: '/about',
      id: '01',
      description: 'Who built F-SPACE?',
      image: profileImage
    },
    {
      name: 'Project Archive',
      path: '/projects',
      id: '02',
      description: 'Explore the missions brought to life.',
      image: projectsImage
    },
    {
      name: 'Tech Inventory',
      path: '/skills',
      id: '03',
      description: 'Unlock the tools and technologies.',
      image: inventoryImage
    },
    {
      name: 'Contact Player',
      path: '/contact',
      id: '04',
      description: 'Establish a communication channel.',
      image: contactImage
    }
  ]

  return (
   <section className="relative isolate w-full overflow-hidden bg-[#080B16] px-6 py-24 md:px-12 lg:px-20">
  <video
    autoPlay
    muted
    loop
    playsInline
    aria-hidden="true"
    className="absolute inset-0 -z-20 h-full w-full object-cover"
  >
    <source src={heroVideo} type="video/mp4" />
  </video>

  <div className="absolute inset-0 -z-10 bg-[#080B16]/65" />
  

  <div className="relative mx-auto w-full max-w-[1600px]">

        <div className="mb-16 text-center">
          <p className="mb-4 text-sm tracking-[5px] text-cyan-400">
            F-SPACE // CONTROL CENTRE
          </p>

          <h2 className="text-4xl font-black tracking-wider text-white md:text-6xl lg:text-7xl">
            SELECT YOUR MISSION
          </h2>

          <p className="mt-4 text-lg tracking-[5px] text-cyan-400">
            Four sectors
          </p>
        </div>

        <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
          {missionCards.map((card) => (
            <NavLink
              key={card.id}
              to={card.path}
              className="group block overflow-hidden rounded-2xl border border-purple-500/40 bg-[#101222] transition-all duration-300 hover:-translate-y-2 hover:border-cyan-400 hover:shadow-[0_0_30px_rgba(34,211,238,0.25)]"
            >
         
              <div className="overflow-hidden">
                <img
                  src={card.image}
                  alt=""
                  className="h-64 w-full object-cover transition-transform duration-500 group-hover:scale-105 md:h-80 lg:h-96"
                />
              </div>

            
              <div className="p-6 md:p-8 lg:p-10">
                <p className="mb-3 text-sm font-semibold tracking-[4px] text-cyan-400">
                  MISSION {card.id}
                </p>

                <h3 className="mb-3 text-3xl font-bold text-white md:text-4xl">
                  {card.name}
                </h3>

                <p className="text-base text-gray-400 md:text-lg">
                  {card.description}
                </p>

                <p className="mt-6 text-sm font-bold tracking-[3px] text-purple-400 group-hover:text-cyan-300">
                  ACCESS SECTOR →
                </p>
              </div>
            </NavLink>
          ))}
        </div>

      </div>
    </section>
  )
}

export default MissionCards