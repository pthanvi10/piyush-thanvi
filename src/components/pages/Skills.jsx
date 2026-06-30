
const Skills = () => {
  const skillCategories = [
    {
      title: "Regulatory & Compliance",
      skills: ["AML/KYC Frameworks", "Corporate Governance", "Statutory Audits", "Data Privacy (GDPR)", "Risk Mitigation"]
    },
    {
      title: "Legal Expertise",
      skills: ["Contract Negotiation", "Corporate Litigation", "Mergers & Acquisitions", "Due Diligence", "Dispute Resolution"]
    },
    {
      title: "Financial Acumen",
      skills: ["Financial Analysis", "Asset Management", "Tax Compliance", "Fraud Investigation", "Portfolio Risk Assessment"]
    }
  ];

  return (
    <section id="skills" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-finance-dark mb-4">Areas of Expertise</h2>
          <div className="w-16 h-1 bg-finance-accent mx-auto mb-6"></div>
          <p className="text-finance-muted max-w-2xl mx-auto">
            A comprehensive blend of legal knowledge and financial strategy to protect assets and drive compliant corporate growth.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {skillCategories.map((category, idx) => (
            <div key={idx} className="bg-finance-light p-8 rounded-lg border border-gray-100 shadow-sm hover:border-finance-accent transition-colors duration-300">
              <h3 className="text-xl font-bold text-finance-dark mb-6 border-b border-finance-primary/10 pb-3">
                {category.title}
              </h3>
              <ul className="space-y-3">
                {category.skills.map((skill, skillIdx) => (
                  <li key={skillIdx} className="flex items-center text-finance-muted">
                    <svg className="w-5 h-5 text-finance-accent mr-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path>
                    </svg>
                    <span className="font-medium">{skill}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;