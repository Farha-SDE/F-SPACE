
import { useState } from 'react'
import { NavLink } from 'react-router-dom'
import { Menu, X, Crosshair, Gamepad2 } from 'lucide-react'

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  const navLinks = [
    { name: 'HOME', path: '/', id: '01' },
    { name: 'ABOUT', path: '/about', id: '02' },
    { name: 'PROJECTS', path: '/projects', id: '03' },
    { name: 'CONTACT', path: '/contact', id: '04' },
  ]

  return (
    <header className="fixed top-0 left-0 w-full z-50">

      <div className="h-1 bg-gradient-to-r from-purple-600 via-cyan-400 to-purple-600" />

      <nav className="bg-[#080B16]/95 backdrop-blur-xl border-b border-purple-500/30">

        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">

       
          <NavLink to="/" className="flex items-center gap-3 group">

            <div className="w-11 h-11 border border-purple-500/60 rounded-lg flex items-center justify-center bg-purple-500/10 group-hover:bg-purple-500/20 transition-all">
              <Gamepad2 className="text-purple-400" size={25} />
            </div>

            <div>
              <h1 className="text-2xl font-black tracking-widest">
                F-<span className="text-purple-500">SPACE</span>
              </h1>

              <p className="text-[9px] tracking-[4px] text-cyan-400">
                BEYOND THE ORDINARY
              </p>
            </div>

          </NavLink>

          <div className="hidden md:flex items-center gap-2">

            {navLinks.map((link) => (
              <NavLink
                key={link.id}
                to={link.path}
                end={link.path === '/'}
                className={({ isActive }) =>
                  `relative px-5 py-3 border transition-all duration-300 group ${
                    isActive
                      ? 'border-purple-500/70 bg-purple-500/15 text-purple-300 shadow-[0_0_18px_rgba(168,85,247,0.18)]'
                      : 'border-transparent text-gray-400 hover:text-cyan-300 hover:border-cyan-500/40'
                  }`
                }
              >

                {({ isActive }) => (
                  <div className="flex flex-col items-center gap-1">

                    <span className="text-[9px] tracking-[3px] text-cyan-400">
                      MISSION {link.id}
                    </span>

                    <span className="text-xs font-bold tracking-widest">
                      {link.name}
                    </span>

                    {isActive && (
                      <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-[2px] bg-purple-400 shadow-[0_0_10px_#a855f7]" />
                    )}

                  </div>
                )}

              </NavLink>
            ))}

          </div>

          <div className="hidden lg:flex items-center gap-3 border border-cyan-500/20 px-4 py-2 rounded-md">

            <Crosshair size={18} className="text-cyan-400" />

            <div>
              <p className="text-[9px] text-gray-500 tracking-widest">
                PLAYER STATUS
              </p>

              <p className="text-xs text-green-400 font-bold tracking-wider">
                ● ONLINE
              </p>
            </div>

          </div>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-purple-400 border border-purple-500/40 p-2 rounded-lg"
            aria-label="Toggle menu"
            aria-expanded={isOpen}
          >
            {isOpen ? <X size={25} /> : <Menu size={25} />}
          </button>

        </div>

     
        {isOpen && (
          <div className="md:hidden border-t border-purple-500/30 bg-[#080B16] p-5">

            <p className="text-xs text-cyan-400 tracking-[4px] mb-5">
              SELECT YOUR MISSION
            </p>

            <div className="flex flex-col gap-3">

              {navLinks.map((link) => (
                <NavLink
                  key={link.id}
                  to={link.path}
                  end={link.path === '/'}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center justify-between p-4 border rounded-md transition-all ${
                      isActive
                        ? 'border-purple-500 bg-purple-500/15 text-purple-300'
                        : 'border-gray-800 text-gray-400 hover:border-cyan-500/50'
                    }`
                  }
                >
                  <span className="text-sm font-bold tracking-widest">
                    {link.name}
                  </span>

                  <span className="text-xs text-cyan-400">
                    0{link.id}
                  </span>

                </NavLink>
              ))}

            </div>

          </div>
        )}

      </nav>
    </header>
  )
}

export default Navbar
