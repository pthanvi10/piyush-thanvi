import { useState } from 'react';

const MobileNav = () => {
  const [activeHash, setActiveHash] = useState('#home');

  // Simple active state tracker based on clicks
  const handleClick = (hash) => {
    setActiveHash(hash);
  };

  const navItems = [
    { 
      name: 'Home', 
      hash: '#home', 
      icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
    },
    { 
      name: 'About', 
      hash: '#about', 
      icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
    },
    { 
      name: 'Skills', 
      hash: '#skills', 
      icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
    },
    { 
      name: 'Exp', 
      hash: '#experience', 
      icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    },
    { 
      name: 'Contact', 
      hash: '#contact', 
      icon: <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    }
  ];

  return (
    <div className="md:hidden fixed bottom-4 left-4 right-4 z-50">
      <div className="bg-finance-dark/90 backdrop-blur-md border border-finance-primary rounded-2xl shadow-2xl px-2 py-3 flex justify-between items-center">
        {navItems.map((item) => (
          <a
            key={item.name}
            href={item.hash}
            onClick={() => handleClick(item.hash)}
            className={`flex flex-col items-center justify-center w-14 h-12 rounded-xl transition-all duration-300 ${
              activeHash === item.hash 
                ? 'text-finance-accent scale-110' 
                : 'text-finance-light/60 hover:text-finance-light'
            }`}
          >
            <svg 
              className="w-6 h-6 mb-1" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              {item.icon}
            </svg>
            <span className="text-[10px] font-medium tracking-wide">
              {item.name}
            </span>
          </a>
        ))}
      </div>
    </div>
  );
};

export default MobileNav;