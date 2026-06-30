
const About = () => {
  const specialties = [
    {
      name: "Corporate Litigation",
      description: "Representing entities in complex commercial disputes, arbitration, and high-stakes breach of contract claims."
    },
    {
      name: "Regulatory Compliance",
      description: "Ensuring strict organizational adherence to financial frameworks, SEBI/RBI guidelines, and international laws."
    },
    {
      name: "Risk Mitigation",
      description: "Proactively identifying, assessing, and neutralizing potential legal and financial liabilities before they escalate."
    },
    {
      name: "Financial Due Diligence",
      description: "Conducting comprehensive legal and financial auditing for M&A, investments, and corporate restructuring."
    },
    {
      name: "Contract Negotiation",
      description: "Drafting, reviewing, and negotiating high-stakes commercial agreements to protect corporate interests."
    },
    {
      name: "Statutory Adherence",
      description: "Guiding executive boards on corporate governance, ethics, and mandatory statutory filing requirements."
    }
  ];

  return (
    <section id="about" className="py-20 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-finance-dark mb-4">About Me</h2>
          <div className="w-16 h-1 bg-finance-accent mx-auto"></div>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          
          {/* Left Column: Summary & CV Button */}
          {/* FIX: Changed 'sticky' to 'lg:sticky' so it only sticks on desktop screens */}
          <div className="lg:sticky lg:top-28 z-10">
            <div className="prose prose-lg text-finance-muted mb-8">
              <p className="mb-4">
                With a robust foundation in corporate law and financial compliance, I specialize in representing financial institutions and commercial entities in complex regulatory matters and dispute resolutions.
              </p>
              <p className="mb-4">
                My practice is built on a proactive approach to risk management, ensuring that organizations not only navigate current legal frameworks safely but are strategically positioned for future legislative shifts.
              </p>
              <p>
                By combining meticulous legal analysis with a deep understanding of corporate financial mechanics, I deliver actionable insights that align with overarching business objectives.
              </p>
            </div>
            
            {/* Secondary CV Download Button */}
            <a 
              href="/Piyush_Thanvi_CV.pdf" 
              download="Piyush_Thanvi_CV.pdf"
              className="inline-flex items-center gap-2 border-2 border-finance-accent text-finance-accent px-6 py-2.5 rounded-lg hover:bg-finance-accent hover:text-white transition-all duration-300 font-medium group"
            >
              <svg 
                className="w-5 h-5 group-hover:-translate-y-0.5 transition-transform" 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              Download Full Resume
            </a>
          </div>
          
          {/* Right Column: Expanding Competencies */}
          <div className="bg-finance-light p-6 md:p-8 rounded-2xl border border-gray-100 shadow-sm relative z-20">
            <h3 className="text-xl font-bold text-finance-dark mb-6 flex items-center gap-2">
              <svg className="w-6 h-6 text-finance-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
              Core Competencies
            </h3>
            
            <div className="flex flex-col gap-3">
              {specialties.map((item, index) => (
                <div 
                  key={index} 
                  /* On mobile, we use active states for tapping instead of just hover */
                  className="group bg-white p-4 rounded-xl shadow-sm border border-gray-50 hover:border-finance-accent/40 active:border-finance-accent/40 hover:shadow-md transition-all duration-300 cursor-default lg:cursor-pointer"
                  /* Slight stagger effect for loading */
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  {/* Skill Header */}
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-finance-accent rounded-full group-hover:scale-150 transition-transform duration-300 flex-shrink-0"></div>
                    <span className="text-finance-dark font-semibold text-md leading-tight">{item.name}</span>
                  </div>
                  
                  {/* Expandable Description using CSS Grid */}
                  <div className="grid grid-rows-[0fr] group-hover:grid-rows-[1fr] transition-[grid-template-rows] duration-500 ease-in-out">
                    <div className="overflow-hidden">
                      <p className="text-finance-muted text-sm pt-2 pl-5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;