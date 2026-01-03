import React from 'react';
import { Briefcase, MapPin, Clock, Download, Calendar, DollarSign } from 'lucide-react';

const Vacancies = () => {
  const vacancies = [
    {
      id: 1,
      title: 'Senior Tax Advisor',
      department: 'Tax Advisory Services',
      location: 'Lilongwe',
      type: 'Full-time',
      experience: '5+ years',
      salary: 'Competitive',
      deadline: '2025-02-28',
      description: 'We are seeking an experienced Senior Tax Advisor to join our growing tax advisory team. The successful candidate will provide expert tax advice to our diverse client base.',
      requirements: [
        'Bachelor\'s degree in Accounting, Finance, or related field',
        'CPA certification required',
        'Minimum 5 years of tax advisory experience',
        'Strong knowledge of Malawi tax laws and regulations',
        'Excellent communication and client management skills'
      ],
      responsibilities: [
        'Provide comprehensive tax advisory services to clients',
        'Prepare and review complex tax returns',
        'Conduct tax planning and compliance reviews',
        'Mentor junior staff members',
        'Stay updated on tax law changes and regulations'
      ],
      downloadUrl: '/documents/senior-tax-advisor-job-description.pdf'
    },
    {
      id: 2,
      title: 'Junior Accountant',
      department: 'Accounting Services',
      location: 'Blantyre',
      type: 'Full-time',
      experience: '1-2 years',
      salary: 'MWK 350,000 - 450,000',
      deadline: '2025-03-15',
      description: 'An excellent opportunity for a recent graduate or junior professional to join our accounting team and develop their career in a supportive environment.',
      requirements: [
        'Bachelor\'s degree in Accounting or Finance',
        'ACCA Part qualification preferred',
        '1-2 years of relevant experience',
        'Proficiency in accounting software (QuickBooks, Sage)',
        'Strong analytical and problem-solving skills'
      ],
      responsibilities: [
        'Assist in preparation of financial statements',
        'Maintain accurate accounting records',
        'Support month-end and year-end closing processes',
        'Assist with client bookkeeping services',
        'Participate in training and development programs'
      ],
      downloadUrl: '/documents/junior-accountant-job-description.pdf'
    },
    {
      id: 3,
      title: 'Business Development Manager',
      department: 'Business Development',
      location: 'Lilongwe/Blantyre',
      type: 'Full-time',
      experience: '3+ years',
      salary: 'Competitive + Commission',
      deadline: '2025-03-31',
      description: 'We are looking for a dynamic Business Development Manager to drive growth and expand our client base across Malawi.',
      requirements: [
        'Bachelor\'s degree in Business, Marketing, or related field',
        'Minimum 3 years of business development experience',
        'Strong network in the business community',
        'Excellent presentation and negotiation skills',
        'Valid driver\'s license and willingness to travel'
      ],
      responsibilities: [
        'Identify and pursue new business opportunities',
        'Build and maintain client relationships',
        'Develop and implement business development strategies',
        'Prepare proposals and presentations',
        'Collaborate with service delivery teams'
      ],
      downloadUrl: '/documents/business-development-manager-job-description.pdf'
    },
    {
      id: 4,
      title: 'IT Support Specialist',
      department: 'Information Technology',
      location: 'Lilongwe',
      type: 'Full-time',
      experience: '2+ years',
      salary: 'MWK 400,000 - 550,000',
      deadline: '2025-02-15',
      description: 'Join our IT team to support our growing technology infrastructure and help clients with their accounting software needs.',
      requirements: [
        'Diploma/Degree in Computer Science or IT',
        'Minimum 2 years of IT support experience',
        'Knowledge of accounting software systems',
        'Strong troubleshooting and problem-solving skills',
        'Excellent customer service skills'
      ],
      responsibilities: [
        'Provide technical support to staff and clients',
        'Maintain and troubleshoot IT systems',
        'Assist with software installations and training',
        'Support network and security infrastructure',
        'Document IT procedures and solutions'
      ],
      downloadUrl: '/documents/it-support-specialist-job-description.pdf'
    }
  ];

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const handleDownload = (downloadUrl: string, jobTitle: string) => {
    // In a real application, this would trigger an actual download
    // For now, we'll show an alert
    alert(`Downloading job description for: ${jobTitle}\nFile: ${downloadUrl}`);
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-blue-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Career Opportunities</h1>
            <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto">
              Join our team of financial professionals and build a rewarding career with us
            </p>
          </div>
        </div>
      </section>

      {/* Why Work With Us */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Work With Us?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We offer a dynamic work environment with opportunities for professional growth and development
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: 'Professional Development',
                description: 'Continuous learning opportunities and career advancement programs'
              },
              {
                title: 'Competitive Benefits',
                description: 'Attractive salary packages with comprehensive benefits'
              },
              {
                title: 'Work-Life Balance',
                description: 'Flexible working arrangements and supportive work environment'
              },
              {
                title: 'Expert Team',
                description: 'Work alongside experienced professionals and industry leaders'
              }
            ].map((benefit, index) => (
              <div key={index} className="text-center p-6 rounded-lg hover:shadow-lg hover:bg-gray-50 transition-all duration-200">
                <div className="bg-teal-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Briefcase className="h-8 w-8 text-teal-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{benefit.title}</h3>
                <p className="text-gray-600">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Current Vacancies */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Current Vacancies
            </h2>
            <p className="text-xl text-gray-600">
              Explore our current job openings and find your next career opportunity
            </p>
          </div>
          
          <div className="space-y-8">
            {vacancies.map((vacancy) => (
              <div key={vacancy.id} className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 overflow-hidden">
                <div className="p-8">
                  <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-6">
                    <div className="flex-1">
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">{vacancy.title}</h3>
                      <p className="text-teal-600 font-semibold mb-4">{vacancy.department}</p>
                      
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                        <div className="flex items-center space-x-2 text-sm text-gray-600">
                          <MapPin size={16} />
                          <span>{vacancy.location}</span>
                        </div>
                        <div className="flex items-center space-x-2 text-sm text-gray-600">
                          <Clock size={16} />
                          <span>{vacancy.type}</span>
                        </div>
                        <div className="flex items-center space-x-2 text-sm text-gray-600">
                          <Briefcase size={16} />
                          <span>{vacancy.experience}</span>
                        </div>
                        <div className="flex items-center space-x-2 text-sm text-gray-600">
                          <DollarSign size={16} />
                          <span>{vacancy.salary}</span>
                        </div>
                      </div>
                      
                      <p className="text-gray-600 mb-6">{vacancy.description}</p>
                    </div>
                    
                    <div className="lg:ml-8 flex-shrink-0">
                      <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-4">
                        <div className="flex items-center space-x-2 text-red-800">
                          <Calendar size={16} />
                          <span className="font-semibold">Application Deadline:</span>
                        </div>
                        <p className="text-red-700 font-medium">{formatDate(vacancy.deadline)}</p>
                      </div>
                      
                      <button
                        onClick={() => handleDownload(vacancy.downloadUrl, vacancy.title)}
                        className="w-full bg-blue-900 hover:bg-blue-800 text-white px-6 py-3 rounded-lg font-semibold transition-colors duration-200 flex items-center justify-center space-x-2"
                      >
                        <Download size={20} />
                        <span>Download Job Description</span>
                      </button>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-3">Requirements:</h4>
                      <ul className="space-y-2">
                        {vacancy.requirements.map((requirement, index) => (
                          <li key={index} className="flex items-start space-x-2">
                            <div className="w-2 h-2 bg-teal-600 rounded-full mt-2 flex-shrink-0"></div>
                            <span className="text-gray-600 text-sm">{requirement}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold text-gray-900 mb-3">Key Responsibilities:</h4>
                      <ul className="space-y-2">
                        {vacancy.responsibilities.map((responsibility, index) => (
                          <li key={index} className="flex items-start space-x-2">
                            <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                            <span className="text-gray-600 text-sm">{responsibility}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Application Process */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              How to Apply
            </h2>
            <p className="text-xl text-gray-600">
              Follow these simple steps to submit your application
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                step: '01',
                title: 'Download Job Description',
                description: 'Click the download button to get the complete job description and requirements.'
              },
              {
                step: '02',
                title: 'Prepare Your Application',
                description: 'Prepare your CV, cover letter, and any required documents mentioned in the job description.'
              },
              {
                step: '03',
                title: 'Submit Application',
                description: 'Email your complete application to dem.cpsfinancialconsultancy@gmail.com with the job title in the subject line.'
              },
              {
                step: '04',
                title: 'Interview Process',
                description: 'Shortlisted candidates will be contacted for interviews. We\'ll keep you updated throughout the process.'
              }
            ].map((step, index) => (
              <div key={index} className="text-center">
                <div className="bg-blue-900 text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                  {step.step}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{step.title}</h3>
                <p className="text-gray-600">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Join Our Team?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Don't see a position that matches your skills? Send us your CV anyway - we're always looking for talented professionals.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="mailto:dem.cpsfinancialconsultancy@gmail.com"
              className="bg-teal-600 hover:bg-teal-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-200"
            >
              Send Your CV
            </a>
            <a 
              href="/contact"
              className="border-2 border-white text-white hover:bg-white hover:text-blue-900 px-8 py-3 rounded-lg font-semibold transition-all duration-200"
            >
              Contact HR
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Vacancies;