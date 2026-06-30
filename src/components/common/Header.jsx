
import Navbar from './Navbar';

const Header = () => {
  return (
    <header className="bg-finance-dark sticky top-0 z-50 border-b border-finance-primary shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo / Name */}
          <div className="shrink-0">
            <a href="#home" className="font-serif text-2xl font-bold text-finance-light tracking-tight">
              Piyush Thanvi<span className="text-finance-accent">.</span>
            </a>
          </div>

          {/* Desktop Navigation (Hidden on Mobile) */}
          <div className="hidden md:block">
            <Navbar isMobile={false} />
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;