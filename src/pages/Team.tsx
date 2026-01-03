import React from 'react';
import { User, Briefcase, GraduationCap } from 'lucide-react';

const Team = () => {
  const partners = [
    {
      name: 'Ephraim Sopo',
      title: 'Senior Partner',
      specialization: 'Tax Advisory & Corporate Finance',
      experience: '15+ years',
      bio: 'Ephraim brings extensive experience in tax advisory services and corporate finance. He specializes in helping businesses optimize their tax strategies and achieve sustainable financial growth.'
    },
    {
      name: 'Marlon Mkandawire',
      title: 'Senior Partner',
      specialization: 'Auditing & Risk Management',
      experience: '12+ years',
      bio: 'Marlon is an expert in auditing and risk management with a proven track record of helping organizations strengthen their internal controls and ensure regulatory compliance.'
    },
    {
      name: 'David Chilembo',
      title: 'Senior Partner',
      specialization: 'Financial Planning & Analysis',
      experience: '14+ years',
      bio: 'David specializes in financial planning and analysis, helping clients develop comprehensive financial strategies and make informed business decisions based on data-driven insights.'
    },
    {
      name: 'Simeon Dzamputeni',
      title: 'Senior Partner',
      specialization: 'Accounting Systems & Software',
      experience: '10+ years',
      bio: 'Simeon is our technology specialist, focusing on accounting systems implementation and software training. He helps clients modernize their financial processes and improve efficiency.'
    },
    {
      name: 'Chisomo Chigauda',
      title: 'Senior Partner',
      specialization: 'Business Advisory & Loan Preparation',
      experience: '13+ years',
      bio: 'Chisomo excels in business advisory services and loan preparation, helping entrepreneurs and established businesses secure funding and develop strategic business plans.'
    },
    {
      name: 'Precious Lunguzi',
      title: 'Senior Partner',
      specialization: 'Small Business Accounting & Training',
      experience: '11+ years',
      bio: 'Precious focuses on small business accounting and training services, empowering small business owners with the knowledge and tools they need for financial success.'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-blue-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Meet Our Expert Team</h1>
            <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto">
              Our experienced senior partners bring decades of combined expertise to serve your financial needs
            </p>
          </div>
        </div>
      </section>

      {/* Team Introduction */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Leadership Excellence
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our team of senior partners represents the highest level of professional expertise and commitment 
              to client success. Each partner brings unique specializations and extensive experience to provide 
              comprehensive financial solutions.
            </p>
          </div>
        </div>
      </section>

      {/* Team Members */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {partners.map((partner, index) => (
              <div key={index} className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 overflow-hidden">
                <div className="p-8">
                  {/* Profile Picture Placeholder */}
                  <div className="bg-gradient-to-br from-blue-100 to-teal-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
                    <User className="h-12 w-12 text-blue-600" />
                  </div>
                  
                  <div className="text-center mb-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{partner.name}</h3>
                    <p className="text-teal-600 font-semibold mb-1">{partner.title}</p>
                    <p className="text-gray-600">{partner.specialization}</p>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <Briefcase className="h-5 w-5 text-gray-400" />
                      <span className="text-sm text-gray-600">{partner.experience} of experience</span>
                    </div>
                    
                    <div className="flex items-start space-x-3">
                      <GraduationCap className="h-5 w-5 text-gray-400 mt-1 flex-shrink-0" />
                      <p className="text-sm text-gray-600">{partner.bio}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Stats */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Collective Expertise
            </h2>
            <p className="text-xl text-gray-600">
              Numbers that reflect our team's commitment to excellence
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: '75+', label: 'Combined Years of Experience' },
              { number: '6', label: 'Senior Partners' },
              { number: '200+', label: 'Clients Served' },
              { number: '100%', label: 'Client Satisfaction Rate' }
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-blue-900 mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Values */}
      <section className="py-20 bg-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Team Values
            </h2>
            <p className="text-xl text-gray-600">
              The principles that unite our team and guide our service
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Professional Excellence',
                description: 'We maintain the highest standards of professional competence and ethical conduct in all our engagements.'
              },
              {
                title: 'Client-Centric Approach',
                description: 'Every decision we make is guided by what is best for our clients and their long-term success.'
              },
              {
                title: 'Continuous Learning',
                description: 'We stay current with industry developments and continuously enhance our skills to serve you better.'
              }
            ].map((value, index) => (
              <div key={index} className="bg-white p-8 rounded-lg shadow-md text-center">
                <h3 className="text-xl font-bold text-gray-900 mb-4">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Work with Our Expert Team?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Contact us today to schedule a consultation with one of our experienced senior partners.
          </p>
          <a 
            href="/contact"
            className="bg-teal-600 hover:bg-teal-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-200 inline-block"
          >
            Schedule a Consultation
          </a>
        </div>
      </section>
    </div>
  );
};

export default Team;