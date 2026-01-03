import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Search, HelpCircle } from 'lucide-react';

const FAQ = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [openItems, setOpenItems] = useState<number[]>([]);

  const faqData = [
    {
      id: 1,
      category: 'General',
      question: 'What services does Dem CPS Financial Consultancy offer?',
      answer: 'We offer a comprehensive range of financial services including tax advisory services, preparation of accounts and ledgers, loan/investment application preparation, accounting software training, professional auditing, and stock taking services. Our team of experienced professionals is dedicated to helping individuals and businesses achieve their financial goals.'
    },
    {
      id: 2,
      category: 'Tax Advisory',
      question: 'How can your tax advisory services help reduce my tax liability?',
      answer: 'Our tax advisory services include comprehensive tax planning strategies, identification of available deductions and credits, proper structuring of business transactions, and ensuring compliance with all tax regulations. We work closely with clients to develop personalized tax strategies that minimize their tax burden while maintaining full compliance with Malawi tax laws.'
    },
    {
      id: 3,
      category: 'Pricing',
      question: 'How do you charge for your services?',
      answer: 'Our pricing structure varies depending on the service and complexity of work required. We offer competitive rates and can provide fixed-price quotes for specific projects or ongoing retainer arrangements for regular services. We believe in transparent pricing and will always discuss costs upfront before beginning any work.'
    },
    {
      id: 4,
      category: 'Software Training',
      question: 'What accounting software do you provide training for?',
      answer: 'We provide comprehensive training for popular accounting software including QuickBooks, Sage, Excel for accounting, and other specialized financial management systems. Our training programs are tailored to your specific needs and can be conducted on-site or at our training facilities. We also offer ongoing support after training completion.'
    },
    {
      id: 5,
      category: 'Loan Preparation',
      question: 'What is included in your loan application preparation service?',
      answer: 'Our loan application preparation service includes business plan development, financial projection modeling, preparation of all required documentation, presentation creation for lenders, and ongoing support throughout the application process. We help increase your chances of loan approval by ensuring your application is comprehensive and professionally presented.'
    },
    {
      id: 6,
      category: 'General',
      question: 'How long has Dem CPS Financial Consultancy been in business?',
      answer: 'Our senior partners collectively bring over 75 years of combined experience in the financial services industry. While our firm continues to evolve, our team members have been serving clients in Malawi for many years, building a strong reputation for professional excellence and client satisfaction.'
    },
    {
      id: 7,
      category: 'Auditing',
      question: 'Do you provide both internal and external audit services?',
      answer: 'Yes, we provide both internal and external audit services. Our external audit services ensure compliance with regulatory requirements and provide independent verification of financial statements. Our internal audit consulting helps organizations strengthen their internal controls, identify risks, and improve operational efficiency.'
    },
    {
      id: 8,
      category: 'General',
      question: 'What makes Dem CPS different from other financial consultancies?',
      answer: 'What sets us apart is our commitment to empowering clients through financial literacy, our personalized approach to each client\'s unique needs, our team of highly experienced senior partners, and our focus on innovative solutions that foster sustainable growth. We don\'t just provide services - we build long-term partnerships with our clients.'
    },
    {
      id: 9,
      category: 'Pricing',
      question: 'Do you offer free consultations?',
      answer: 'Yes, we offer initial consultations to understand your needs and discuss how we can help. This allows us to provide you with accurate information about our services and pricing. Contact us to schedule your consultation with one of our senior partners.'
    },
    {
      id: 10,
      category: 'Software Training',
      question: 'How long does accounting software training typically take?',
      answer: 'Training duration depends on the software complexity and your current skill level. Basic training sessions typically range from half-day to full-day programs, while comprehensive training may take several days. We also offer ongoing support and advanced training modules as needed.'
    },
    {
      id: 11,
      category: 'Tax Advisory',
      question: 'When should I start tax planning for the year?',
      answer: 'Tax planning should be an ongoing process throughout the year, not just at tax time. However, we recommend starting formal tax planning discussions at least 3-4 months before the end of your financial year. This gives us adequate time to implement tax-saving strategies and ensure all necessary documentation is in place.'
    },
    {
      id: 12,
      category: 'General',
      question: 'Do you work with both individuals and businesses?',
      answer: 'Yes, we serve both individual clients and businesses of all sizes - from small startups to large corporations. Our services are tailored to meet the specific needs of each client, whether you\'re an individual seeking personal tax advice or a business requiring comprehensive financial services.'
    }
  ];

  const categories = ['All', 'General', 'Tax Advisory', 'Pricing', 'Software Training', 'Loan Preparation', 'Auditing'];

  const filteredFAQs = faqData.filter(faq => {
    const matchesSearch = faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         faq.answer.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || faq.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const toggleItem = (id: number) => {
    setOpenItems(prev => 
      prev.includes(id) 
        ? prev.filter(item => item !== id)
        : [...prev, id]
    );
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-blue-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Frequently Asked Questions</h1>
            <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto">
              Find answers to common questions about our services and how we can help you
            </p>
          </div>
        </div>
      </section>

      {/* Search and Filter Section */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-6 items-center justify-between">
            {/* Search Bar */}
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                placeholder="Search FAQs..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
              />
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200 ${
                    selectedCategory === category
                      ? 'bg-blue-900 text-white'
                      : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-300'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredFAQs.length === 0 ? (
            <div className="text-center py-12">
              <HelpCircle className="h-16 w-16 text-gray-400 mx-auto mb-4" />
              <p className="text-xl text-gray-600">No FAQs found matching your search criteria.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {filteredFAQs.map((faq) => (
                <div key={faq.id} className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200">
                  <button
                    onClick={() => toggleItem(faq.id)}
                    className="w-full px-6 py-4 text-left flex items-center justify-between focus:outline-none focus:ring-2 focus:ring-teal-500 focus:ring-inset rounded-lg"
                  >
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-1">
                        <span className="bg-teal-100 text-teal-800 text-xs font-medium px-2.5 py-0.5 rounded">
                          {faq.category}
                        </span>
                      </div>
                      <h3 className="text-lg font-semibold text-gray-900 pr-4">
                        {faq.question}
                      </h3>
                    </div>
                    <div className="flex-shrink-0">
                      {openItems.includes(faq.id) ? (
                        <ChevronUp className="h-5 w-5 text-gray-500" />
                      ) : (
                        <ChevronDown className="h-5 w-5 text-gray-500" />
                      )}
                    </div>
                  </button>
                  
                  {openItems.includes(faq.id) && (
                    <div className="px-6 pb-4">
                      <div className="border-t border-gray-200 pt-4">
                        <p className="text-gray-600 leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Still Have Questions?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Can't find the answer you're looking for? Our team is here to help you with any questions about our services.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="/contact"
              className="bg-blue-900 hover:bg-blue-800 text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-200"
            >
              Contact Us
            </a>
            <a 
              href="mailto:dem.cpsfinancialconsultancy@gmail.com"
              className="border-2 border-blue-900 text-blue-900 hover:bg-blue-900 hover:text-white px-8 py-3 rounded-lg font-semibold transition-all duration-200"
            >
              Email Us Directly
            </a>
          </div>
        </div>
      </section>

      {/* Quick Tips Section */}
      <section className="py-20 bg-blue-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Quick Tips for Working with Us
            </h2>
            <p className="text-xl text-blue-100">
              Make the most of our services with these helpful tips
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Prepare Your Documents',
                description: 'Have your financial documents organized and readily available for consultations and service delivery.'
              },
              {
                title: 'Ask Questions',
                description: 'Don\'t hesitate to ask questions about our processes, recommendations, or any financial matters you don\'t understand.'
              },
              {
                title: 'Plan Ahead',
                description: 'Contact us well in advance of deadlines to ensure we have adequate time to provide the best service possible.'
              }
            ].map((tip, index) => (
              <div key={index} className="bg-blue-800 p-6 rounded-lg">
                <h3 className="text-xl font-bold mb-3">{tip.title}</h3>
                <p className="text-blue-100">{tip.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default FAQ;