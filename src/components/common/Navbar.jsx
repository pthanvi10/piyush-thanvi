

const Navbar = ({ isMobile }) => {
  const links = ['Home', 'About', 'Skills', 'Experience', 'Contact'];

  return (
    <nav className={`${isMobile ? 'flex flex-col space-y-4' : 'hidden md:flex space-x-8'}`}>
      {links.map((link) => (
        <a 
          key={link} 
          href={`#${link.toLowerCase()}`} 
          // 1. We make the container relative and add 'group' for child animations
          className="group relative text-finance-light/90 hover:text-white transition-colors duration-300 font-medium text-sm tracking-wide py-1"
        >
          {link}
          
          {/* 2. Animated Underline - Desktop Only */}
          {!isMobile && (
            <span className="absolute bottom-0 left-0 h-0.5 w-full bg-finance-accent transform scale-x-0 origin-center group-hover:scale-x-100 transition-transform duration-400 ease-out"></span>
          )}
        </a>
      ))}
    </nav>
  );
};

export default Navbar;