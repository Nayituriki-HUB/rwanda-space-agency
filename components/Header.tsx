
import React from 'react';

const RwandaFlag: React.FC = () => (
    <svg width="60" height="40" viewBox="0 0 60 40" className="mr-4 rounded-sm">
        <rect width="60" height="20" fill="#2060A5"/>
        <rect y="20" width="60" height="10" fill="#C1D643"/>
        <rect y="30" width="60" height="10" fill="#52B350"/>
        <g transform="translate(49, 10) scale(0.6)">
            <path d="M 0,-10 L 2.9389, -4.0451 H 9.5106 L 4.7553, -0.9549 L 7.6942, 6.0451 L 0, 2 L -7.6942, 6.0451 L -4.7553, -0.9549 L -9.5106, -4.0451 H -2.9389 Z" fill="#E5AB3A"/>
        </g>
    </svg>
);

const Header: React.FC = () => {
  return (
    <header className="flex flex-col items-center text-center">
        <div className="flex items-center">
            <RwandaFlag />
            <h1 className="font-orbitron text-4xl md:text-5xl font-bold tracking-wider text-white">
                RWANDA SPACE AGENCY
            </h1>
        </div>
      <p className="font-orbitron text-xl md:text-2xl text-blue-300 mt-2 font-semibold">
        DIGITAL ASTRONAUT LICENSE
      </p>
    </header>
  );
};

export default Header;
