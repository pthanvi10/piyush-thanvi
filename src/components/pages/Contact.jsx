

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-finance-light">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-finance-dark mb-4">Professional Inquiry</h2>
          <div className="w-16 h-1 bg-finance-accent mx-auto mb-6"></div>
          <p className="text-finance-muted">
            Available for corporate consultations, compliance audits, and legal representation.
          </p>
        </div>

        <div className="bg-white p-8 rounded-lg shadow-md border border-gray-100">
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-finance-dark mb-2">Full Name</label>
                <input 
                  type="text" 
                  className="w-full px-4 py-3 rounded border border-gray-300 focus:ring-2 focus:ring-finance-accent focus:border-transparent outline-none transition"
                  placeholder="Jane Doe"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-finance-dark mb-2">Organization</label>
                <input 
                  type="text" 
                  className="w-full px-4 py-3 rounded border border-gray-300 focus:ring-2 focus:ring-finance-accent focus:border-transparent outline-none transition"
                  placeholder="Company Name"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-finance-dark mb-2">Email Address</label>
              <input 
                type="email" 
                className="w-full px-4 py-3 rounded border border-gray-300 focus:ring-2 focus:ring-finance-accent focus:border-transparent outline-none transition"
                placeholder="jane@company.com"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-finance-dark mb-2">Message</label>
              <textarea 
                rows="4" 
                className="w-full px-4 py-3 rounded border border-gray-300 focus:ring-2 focus:ring-finance-accent focus:border-transparent outline-none transition"
                placeholder="Briefly describe your compliance or legal requirements..."
              ></textarea>
            </div>
            <button 
              type="submit" 
              className="w-full bg-finance-dark text-white font-medium py-3 rounded shadow hover:bg-finance-primary transition-colors"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;