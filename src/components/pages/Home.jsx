

const Home = () => {

  return (
    <section section id="home" className="relative min-h-[calc(100vh-5rem)] flex items-center pt-24 pb-12 overflow-hidden">
      
      {/* Background Animated Elements */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-20">
        <div className="absolute -top-32 -left-32 w-96 h-96 border-40 border-finance-accent rounded-full animate-pulse-slow"></div>
        <div className="absolute top-1/4 right-0 w-80 h-80 bg-linear-to-br from-finance-primary to-transparent rounded-full blur-3xl opacity-20 animate-float"></div>
        <div className="absolute bottom-20 left-1/4 w-12 h-12 border-2 border-finance-dark/10 rotate-12 animate-float [animation-delay:2s]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-12 items-center">
          
          {/* Text Content */}
          <div className="lg:col-span-7 lg:pr-10 text-center lg:text-left pt-8 lg:pt-0">
            <span className="text-finance-accent font-semibold tracking-wider uppercase text-xs md:text-sm mb-4 block">
              CAPITAL MARKETS, REGULATORY OPERATIONS & COMPLIANCE PROFESSIONAL  
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-finance-dark leading-tight mb-6 tracking-tight">
              Driving Operational Excellence.  <br />
              <span className="text-finance-primary">Delivering Regulatory Confidence.</span>
            </h1>
            <p className="text-justify text-base sm:text-lg text-finance-muted mb-8 max-w-lg mx-auto lg:mx-0">
              
Capital Markets Operations professional with 2+ years of experience supporting securities operations, issuer onboarding, regulatory documentation, and compliance within a SEBI-regulated financial institution. Experienced in validating corporate and regulatory information, managing end-to-end ISIN lifecycle processes, ensuring data integrity, maintaining audit-ready documentation, and collaborating with cross-functional stakeholders to deliver accurate, compliant, and risk-controlled operational outcomes. Passionate about strengthening operational controls, improving process efficiency, and contributing to global financial institutions through disciplined execution and continuous learning.
            </p>
            
            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row flex-wrap gap-4 justify-center lg:justify-start">
              <a 
                href="#contact" 
                className="bg-finance-dark text-white px-8 py-3.5 rounded-xl shadow-lg hover:bg-finance-primary hover:-translate-y-0.5 transition-all duration-300 font-medium text-sm text-center"
              >
                Let's Connect
              </a>
              
              <a 
                href="/PIYUSH_THANVI_CV.pdf" 
                download="PIYUSH_THANVI_CV.pdf"
                className="group flex justify-center items-center gap-2.5 bg-finance-accent text-white px-8 py-3.5 rounded-xl shadow-lg hover:shadow-xl hover:brightness-110 transition-all duration-300 font-medium text-sm"
              >
                <svg className="w-5 h-5 group-hover:animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/>
                </svg>
                Download Credentials
              </a>
            </div>
          </div>
          
          {/* Animated Profile Section */}
          <div className="lg:col-span-5 flex justify-center relative pb-10 lg:pb-0 mt-8 lg:mt-0">
            
            {/* Main Wrapper with Fade-in Animation */}
            <div className="relative animate-fade-in-up w-full max-w-70 sm:max-w-[320px]">
              
              {/* Gold Decorative Accent */}
              {/* FIX: Scaled to match the image, reduced offset on mobile (-top-3, -right-3) */}
              <div className="absolute -top-3 -right-3 sm:-top-5 sm:-right-5 w-full h-80 sm:h-96 border-[3px] border-finance-accent rounded-2xl z-0 opacity-80 animate-pulse-slow"></div>
              
              {/* Photo Wrapper */}
              <div className="relative w-full h-80 sm:h-96 rounded-2xl shadow-2xl overflow-hidden animate-float z-10 bg-finance-primary">
                <img 
                  src={`/Hero.png`} 
                  alt="Professional Portrait" 
                  className="w-full h-full object-cover object-top scale-105"
                  loading="eager"
                />
                <div className="absolute inset-0 bg-linear-to-t from-finance-dark/60 via-transparent to-transparent"></div>
                <div className="absolute inset-0 border border-white/10 rounded-2xl"></div>
              </div>
              
              {/* Floating Compliance Badge */}
              {/* FIX: Brought inward to "left-2" on mobile so it doesn't get chopped off by the screen edge */}
              <div className="absolute -bottom-6 left-2 sm:-bottom-8 sm:-left-10 bg-white p-3 sm:p-4 rounded-xl shadow-xl z-20 animate-float [animation-delay:1s] border border-gray-100">
                <div className="flex items-center gap-2 sm:gap-3">
                  <div className="relative flex h-3 w-3 sm:h-4 sm:w-4 shrink-0">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 sm:h-4 sm:w-4 bg-green-500"></span>
                  </div>
                  <p className="text-xs sm:text-sm font-bold text-finance-dark whitespace-nowrap">Compliance Certified</p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Home;