
import React from 'react';
import { LicenseData } from '../types';

interface LicenseCardProps {
  data: LicenseData;
}

const RwandaFlagIcon: React.FC = () => (
    <svg width="30" height="20" viewBox="0 0 60 40" className="rounded-sm">
        <rect width="60" height="20" fill="#2060A5"/>
        <rect y="20" width="60" height="10" fill="#C1D643"/>
        <rect y="30" width="60" height="10" fill="#52B350"/>
        <g transform="translate(49, 10) scale(0.6)">
            <path d="M 0,-10 L 2.9389, -4.0451 H 9.5106 L 4.7553, -0.9549 L 7.6942, 6.0451 L 0, 2 L -7.6942, 6.0451 L -4.7553, -0.9549 L -9.5106, -4.0451 H -2.9389 Z" fill="#E5AB3A"/>
        </g>
    </svg>
);

const LicenseCard: React.FC<LicenseCardProps> = ({ data }) => {
  return (
    <div className="w-full max-w-lg bg-gray-800 rounded-2xl shadow-lg border border-blue-500/50 overflow-hidden transform transition-all duration-500 animate-fade-in-up">
      <div className="p-6 bg-gradient-to-br from-gray-900 to-gray-800">
        <div className="flex justify-between items-center">
          <div className="flex items-center">
            <RwandaFlagIcon />
            <span className="ml-3 font-orbitron font-bold text-white text-lg">RWANDA SPACE AGENCY</span>
          </div>
          <div className="font-mono text-xs text-blue-300">OFFICIAL LICENSE</div>
        </div>
      </div>
      
      <div className="p-6 md:p-8 flex flex-col md:flex-row items-center md:items-start md:space-x-8">
        <div className="flex-shrink-0 mb-6 md:mb-0">
          <img 
            src={data.photoUrl} 
            alt="Astronaut Portrait"
            className="w-36 h-36 rounded-full border-4 border-blue-400 object-cover shadow-2xl"
          />
        </div>
        
        <div className="text-center md:text-left">
          <h2 className="text-3xl font-orbitron font-bold text-white uppercase tracking-wide">{data.name}</h2>
          <p className="text-blue-300 mt-1 font-semibold">Digital Astronaut</p>
          
          <div className="mt-4 text-gray-300 leading-relaxed text-sm">
            <p className="font-semibold text-gray-400">BIOMETRIC DATA:</p>
            <p>"{data.bio}"</p>
          </div>
          
          <div className="mt-6 flex flex-wrap justify-center md:justify-start gap-x-6 gap-y-2 text-xs font-mono text-gray-400">
            <div>
              <p className="text-blue-400">LICENSE ID</p>
              <p className="text-gray-200">{data.licenseId}</p>
            </div>
            <div>
              <p className="text-blue-400">ISSUE DATE</p>
              <p className="text-gray-200">{data.issueDate}</p>
            </div>
          </div>
        </div>
      </div>
      <div className="bg-gray-900 px-6 py-2 text-center text-xs text-gray-500 font-mono">
        This license grants the holder access to all RSA facilities and orbital vessels.
      </div>
       <style>{`
        @keyframes fade-in-up {
            0% {
                opacity: 0;
                transform: translateY(20px);
            }
            100% {
                opacity: 1;
                transform: translateY(0);
            }
        }
        .animate-fade-in-up {
            animation: fade-in-up 0.6s ease-out forwards;
        }
    `}</style>
    </div>
  );
};

export default LicenseCard;
