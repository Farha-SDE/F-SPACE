import React from "react";

const skills = [
  { name: "Frontend Development", level: 85 },
  { name: "Backend Development", level: 70 },
  { name: "Problem Solving", level: 60 },
  { name: "UI/UX Design", level: 80 },
];

function PlayerStats() {
  return (
    <div className="mt-8">
      <h3 className="text-cyan-400 text-sm tracking-widest mb-5">
        PLAYER ATTRIBUTES
      </h3>

      {skills.map((skill) => (
        <div key={skill.name} className="mb-4">
          <div className="flex justify-between text-sm mb-2">
            <span className="text-gray-300">
              {skill.name}
            </span>

            <span className="text-cyan-400">
              {skill.level}%
            </span>
          </div>

          <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-purple-500 to-cyan-400 rounded-full"
              style={{ width: `${skill.level}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

export default PlayerStats;