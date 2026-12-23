import React, { useState } from "react";
import architect from "../../assets/architect.png";

function CharacterScene() {
  const [rotation, setRotation] = useState({
    x: 0,
    y: 0,
  });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();

    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const rotateY = (x / rect.width - 0.5) * 100;
    const rotateX = (0.5 - y / rect.height) * 100;

    setRotation({
      x: rotateX,
      y: rotateY,
    });
  };

  const handleMouseLeave = () => {
    setRotation({ x: 0, y: 0 });
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="w-full h-full"
      style={{ perspective: "1000px" }}
    >
      <div
        className="
          relative w-full h-full
          rounded-2xl overflow-hidden
          p-[2px]
          bg-gradient-to-br
          from-purple-500 via-cyan-400 to-purple-600
          shadow-[0_0_25px_rgba(168,85,247,0.5)]
        "
        style={{
          transform: `rotateX(${rotation.x}deg) rotateY(${rotation.y}deg)`,
          transition: "transform 0.15s ease-out",
        }}
      >
        <div className=" relative w-full h-full bg-[#080B16] rounded-2xl overflow-hidden">
         <img
  src={architect}
  alt="The Architect"
  className="w-full h-full object-contain transition-transform duration-300"
  style={{
    transform: `translateX(${rotation.y * 0.5}px)
                translateY(${-rotation.x * 0.5}px)`
  }}
/>
<div
  className="
    absolute inset-0 overflow-hidden
    pointer-events-none
  "
>
  <div
    className="
      absolute top-0 left-0 w-full h-[3px]
      bg-cyan-400/70
      shadow-[0_0_20px_#22d3ee]
      animate-[scan_4s_linear_infinite]
    "
  />
</div>
<div
  className="
    absolute bottom-[10%] left-1/2
    -translate-x-1/2
    w-[65%] h-[45px]
    rounded-[50%]
    border-2 border-cyan-400
    bg-cyan-400/10
    shadow-[0_0_25px_#22d3ee]
    pointer-events-none
  "
>
  <div
    className="
      absolute inset-1
      rounded-[50%]
      border-2 border-dashed border-purple-400
      animate-[spin_6s_linear_infinite]
    "
  />
</div>

<span
  className="
    absolute top-[20%] left-[15%]
    w-2 h-2 rounded-full bg-cyan-400
    shadow-[0_0_15px_#22d3ee]
    pointer-events-none
    transition-transform duration-200
  "
  style={{
    transform: `translateX(${rotation.y * 1.5}px)
                translateY(${-rotation.x * 1.5}px)`
  }}
/>
<span className="absolute top-[45%] right-[12%]
  w-2 h-2 rounded-full bg-purple-500
  shadow-[0_0_12px_#a855f7]
  animate-pulse pointer-events-none"
/>

<span className="absolute bottom-[25%] left-[20%]
  w-1 h-1 rounded-full bg-purple-400
  shadow-[0_0_10px_#c084fc]
  animate-pulse pointer-events-none"
/>
          <div className="absolute top-3 left-3 flex items-center gap-2
  rounded-full border border-cyan-400/40 bg-[#080B16]/80
  px-3 py-1 text-xs tracking-widest text-cyan-300">
  <span className="h-2 w-2 rounded-full bg-cyan-400 animate-pulse" />
  CHARACTER ACTIVE
</div>

<div className="absolute bottom-3 left-3 right-3
  rounded-lg border border-purple-500/40 bg-[#080B16]/80
  px-4 py-2">
  <p className="text-[10px] tracking-[0.3em] text-cyan-400">
    CLASS // DEVELOPER
  </p>
  <h2 className="text-lg font-bold tracking-widest text-white">
    THE ARCHITECT
  </h2>
</div>
        </div>
      </div>
    </div>
  );
}

export default CharacterScene;