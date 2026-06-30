import {useState} from 'react'
const Experience = () => {
  // State to track which experience card is currently expanded
  const [expandedIndex, setExpandedIndex] = useState(0); // Default to the first one being open

  const toggleExpand = (index) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  const experiences = [
    {
      role: "Officer",
      company: "CIL Securities Ltd",
      location: "Hyderabad, Telangana, India · On-site",
      duration: "Apr 2024 - Mar 2026 · 2 yrs",
      skills: "Regulatory Compliance, Compliance Documentation, SEBI Guidelines, +10 more",
      description: [
        "Review corporate documentation submitted by issuer companies during the ISIN application process to ensure completeness and regulatory compliance.",
        "Validate shareholding information and supporting documents prior to submission to depositories.",
        "Identify documentation discrepancies and coordinate with issuers to resolve gaps in regulatory filings.",
        "Maintain structured records and audit-ready documentation for regulatory and operational review.",
        "Coordinate with depositories such as CDSL and internal teams to ensure accurate processing of securities information.",
        "Analyzed ownership structures to identify Ultimate Beneficial Owners (UBOs) and assess control risks.",
        "Ensure adherence to SEBI and depository regulatory guidelines during documentation verification and processing activities.",
        "Performed risk-based review of client documentation to identify discrepancies and potential compliance risks.",
        "Escalated inconsistencies and supported decision-making in line with regulatory and compliance standards."
      ]
    },
    {
      role: "Management Trainee",
      company: "CIL Securities Ltd",
      location: "Hyderabad, Telangana, India · On-site",
      duration: "Nov 2023 - Apr 2024 · 6 mos",
      skills: "Trade Execution, Client Relations, NISM Series VIII, +5 more",
      description: [
        "Assisted in execution and processing of equity trades on NSE and BSE platforms across cash and derivatives segments.",
        "Supported preparation of end-of-day trade reports and reconciliation to ensure accuracy and transparency in client transactions.",
        "Monitored market activity and assisted in trade settlement coordination and operational support.",
        "Developed foundational knowledge of Indian securities markets, trading mechanisms, and exchange operations.",
        "Ensured adherence to SEBI regulatory guidelines, internal compliance procedures, and client KYC requirements during trading and documentation processes.",
        "Gained exposure to equity derivatives markets, supported by NISM Series VIII – Equity Derivatives Certification."
      ]
    }
  ];

  return (
    <section id="experience" className="py-20 bg-finance-light">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-finance-dark mb-4">Professional Experience</h2>
          <div className="w-16 h-1 bg-finance-accent mx-auto mb-6"></div>
          <p className="text-finance-muted">
            A proven track record in regulatory frameworks, corporate documentation, and equity market compliance.
          </p>
        </div>

        <div className="relative border-l-2 border-finance-primary/20 ml-3 md:ml-0">
          {experiences.map((exp, index) => {
            const isExpanded = expandedIndex === index;
            
            return (
              <div key={index} className="mb-8 pl-8 relative group">
                
                {/* Timeline Dot (Animates when expanded) */}
                <div className={`absolute w-4 h-4 rounded-full -left-[9px] top-6 shadow-sm transition-all duration-300 ${
                  isExpanded ? 'bg-finance-accent scale-125' : 'bg-finance-primary/40 group-hover:bg-finance-accent'
                }`}></div>
                
                {/* Expandable Card */}
                <div 
                  onClick={() => toggleExpand(index)}
                  className={`bg-white rounded-xl shadow-sm border cursor-pointer transition-all duration-300 overflow-hidden ${
                    isExpanded ? 'border-finance-accent shadow-md' : 'border-gray-100 hover:border-finance-accent/50'
                  }`}
                >
                  {/* Card Header (Always Visible) */}
                  <div className="p-6 flex flex-col md:flex-row md:justify-between md:items-start gap-4">
                    <div>
                      <h3 className="text-xl font-bold text-finance-dark group-hover:text-finance-accent transition-colors">
                        {exp.role}
                      </h3>
                      <h4 className="text-lg text-finance-primary font-medium flex items-center gap-2 mt-1">
                        <svg className="w-4 h-4 text-finance-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                        </svg>
                        {exp.company}
                      </h4>
                      <p className="text-sm text-finance-muted mt-1 flex items-center gap-1">
                         <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                         {exp.location}
                      </p>
                    </div>
                    
                    <div className="flex flex-col md:items-end">
                      <span className="inline-block bg-finance-primary/5 border border-finance-primary/10 text-finance-dark text-sm font-semibold px-3 py-1 rounded-full">
                        {exp.duration}
                      </span>
                      {/* Chevron Icon indicating expand/collapse */}
                      <svg 
                        className={`w-6 h-6 text-finance-muted mt-3 transition-transform duration-300 hidden md:block ${isExpanded ? 'rotate-180 text-finance-accent' : ''}`} 
                        fill="none" stroke="currentColor" viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </div>

                  {/* Card Body (Expandable via CSS Grid) */}
                  <div className={`grid transition-[grid-template-rows] duration-500 ease-in-out bg-gray-50 border-t ${
                    isExpanded ? 'grid-rows-[1fr] border-gray-100' : 'grid-rows-[0fr] border-transparent'
                  }`}>
                    <div className="overflow-hidden">
                      <div className="p-6 pt-5">
                        
                        {/* Skills Tag */}
                        <div className="mb-5 flex items-start gap-2">
                           <span className="bg-finance-dark text-white text-xs font-bold px-2 py-1 rounded uppercase tracking-wide">Skills</span>
                           <span className="text-sm text-finance-muted font-medium">{exp.skills}</span>
                        </div>

                        {/* Bullet Points */}
                        <ul className="space-y-3">
                          {exp.description.map((point, i) => (
                            <li key={i} className="flex items-start text-finance-dark/80 text-sm md:text-base">
                              <svg className="w-5 h-5 text-finance-accent mr-3 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                              </svg>
                              <span className="leading-relaxed">{point}</span>
                            </li>
                          ))}
                        </ul>
                        
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Experience;