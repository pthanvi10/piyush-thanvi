const Footer = () => {
  
  // Smoothly scrolls the window back to the absolute top
  const scrollToTop = (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="bg-finance-dark py-8 border-t border-finance-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
        
        {/* Copyright */}
        <p className="text-finance-muted text-sm text-center md:text-left">
          &copy; {new Date().getFullYear()} Piyush Thanvi. All rights reserved.
        </p>
        
        {/* Contact Links with Icons */}
        <div className="flex flex-wrap justify-center items-center gap-6 text-sm">
          
          {/* Phone */}
          <a 
            href="tel:+916375993458" 
            className="group flex items-center gap-2 text-finance-muted hover:text-finance-accent transition-colors"
          >
            <svg 
              className="w-4 h-4 group-hover:animate-bounce" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            +91 6375993458
          </a>

          {/* LinkedIn */}
          <a 
            href="https://www.linkedin.com/in/piyush-thanvi-308897299/" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="flex items-center gap-2 text-finance-muted hover:text-finance-accent transition-colors"
          >
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
            </svg>
            LinkedIn
          </a>

          {/* Contact (Email anchor) */}
          <a 
            href="#contact" 
            className="flex items-center gap-2 text-finance-muted hover:text-finance-accent transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            Contact
          </a>
        </div>

        {/* Back to Top Button with Hover Animation */}
        <button 
          onClick={scrollToTop}
          aria-label="Scroll back to top"
          className="group p-3 rounded-full bg-finance-primary/30 hover:bg-finance-accent text-finance-muted hover:text-white transition-all duration-300 border border-finance-primary hover:border-transparent focus:outline-none focus:ring-2 focus:ring-finance-accent focus:ring-offset-2 focus:ring-offset-finance-dark shadow-lg hidden md:block"
        >
          <svg 
            className="w-5 h-5 transform group-hover:-translate-y-1 transition-transform duration-300" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M5 15l7-7 7 7" />
          </svg>
        </button>

      </div>
    </footer>
  );
};

export default Footer;