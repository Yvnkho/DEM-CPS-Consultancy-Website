import React from 'react';
import { Users, Shield, FileText, Award, Target, Eye } from 'lucide-react';

const Governance = () => {
  const boardMembers = [
    {
      name: 'Dr. James Mwanza',
      position: 'Chairman of the Board',
      qualifications: 'PhD in Finance, CPA',
      experience: '25+ years in financial services',
      bio: 'Former Deputy Governor of Reserve Bank of Malawi with extensive experience in financial regulation and policy development.'
    },
    {
      name: 'Prof. Grace Banda',
      position: 'Independent Director',
      qualifications: 'PhD in Accounting, FCCA',
      experience: '20+ years in academia and consulting',
      bio: 'Professor of Accounting at University of Malawi and renowned expert in international financial reporting standards.'
    },
    {
      name: 'Mr. Peter Chisale',
      position: 'Independent Director',
      qualifications: 'MBA, CPA, CIA',
      experience: '18+ years in audit and risk management',
      bio: 'Former Partner at international audit firm with specialization in risk management and internal controls.'
    }
  ];

  const secretariat = [
    {
      name: 'Ephraim Sopo',
      position: 'Managing Partner & CEO',
      department: 'Executive Management',
      responsibilities: ['Strategic oversight', 'Client relationship management', 'Business development']
    },
    {
      name: 'Marlon Mkandawire',
      position: 'Chief Operating Officer',
      department: 'Operations',
      responsibilities: ['Operational excellence', 'Quality assurance', 'Process optimization']
    },
    {
      name: 'David Chilembo',
      position: 'Chief Financial Officer',
      department: 'Finance',
      responsibilities: ['Financial planning', 'Risk management', 'Compliance oversight']
    },
    {
      name: 'Simeon Dzamputeni',
      position: 'Head of Technology',
      department: 'Technology & Innovation',
      responsibilities: ['IT strategy', 'System implementation', 'Digital transformation']
    },
    {
      name: 'Chisomo Chigauda',
      position: 'Head of Business Advisory',
      department: 'Advisory Services',
      responsibilities: ['Business consulting', 'Loan preparation', 'Strategic planning']
    },
    {
      name: 'Precious Lunguzi',
      position: 'Head of Training & Development',
      department: 'Human Resources',
      responsibilities: ['Staff development', 'Training programs', 'Knowledge management']
    }
  ];

  const governancePrinciples = [
    {
      icon: Shield,
      title: 'Integrity & Ethics',
      description: 'We maintain the highest standards of professional integrity and ethical conduct in all our operations.'
    },
    {
      icon: Target,
      title: 'Accountability',
      description: 'Clear accountability structures ensure responsible decision-making and transparent reporting.'
    },
    {
      icon: Eye,
      title: 'Transparency',
      description: 'Open communication and transparent processes build trust with our stakeholders.'
    },
    {
      icon: Users,
      title: 'Stakeholder Engagement',
      description: 'Active engagement with all stakeholders ensures their interests are considered in our decisions.'
    }
  ];

  const committees = [
    {
      name: 'Audit & Risk Committee',
      chair: 'Mr. Peter Chisale',
      purpose: 'Oversees financial reporting, internal controls, and risk management processes.',
      meetings: 'Quarterly'
    },
    {
      name: 'Governance & Ethics Committee',
      chair: 'Prof. Grace Banda',
      purpose: 'Ensures compliance with governance standards and ethical guidelines.',
      meetings: 'Bi-annually'
    },
    {
      name: 'Strategy & Development Committee',
      chair: 'Dr. James Mwanza',
      purpose: 'Reviews strategic initiatives and business development opportunities.',
      meetings: 'Quarterly'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-blue-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Corporate Governance</h1>
            <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto">
              Committed to excellence through strong governance, transparency, and accountability
            </p>
          </div>
        </div>
      </section>

      {/* Governance Principles */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Governance Principles
            </h2>
            <p className="text-xl text-gray-600">
              The foundation of our commitment to excellence and stakeholder trust
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {governancePrinciples.map((principle, index) => (
              <div key={index} className="text-center p-6 rounded-lg hover:shadow-lg hover:bg-gray-50 transition-all duration-200">
                <div className="bg-teal-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <principle.icon className="h-8 w-8 text-teal-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{principle.title}</h3>
                <p className="text-gray-600">{principle.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Board of Directors */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Board of Directors
            </h2>
            <p className="text-xl text-gray-600">
              Distinguished leaders providing strategic oversight and governance
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {boardMembers.map((member, index) => (
              <div key={index} className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 overflow-hidden">
                <div className="p-8">
                  <div className="bg-gradient-to-br from-blue-100 to-teal-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Users className="h-12 w-12 text-blue-600" />
                  </div>
                  
                  <div className="text-center mb-6">
                    <h3 className="text-xl font-bold text-gray-900 mb-2">{member.name}</h3>
                    <p className="text-teal-600 font-semibold mb-1">{member.position}</p>
                    <p className="text-sm text-gray-600 mb-2">{member.qualifications}</p>
                    <p className="text-sm text-gray-500">{member.experience}</p>
                  </div>
                  
                  <p className="text-gray-600 text-sm">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Secretariat */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Executive Secretariat
            </h2>
            <p className="text-xl text-gray-600">
              Our executive team driving operational excellence and strategic implementation
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {secretariat.map((member, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200">
                <div className="text-center mb-4">
                  <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Award className="h-8 w-8 text-blue-600" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900">{member.name}</h3>
                  <p className="text-teal-600 font-semibold text-sm">{member.position}</p>
                  <p className="text-gray-500 text-sm">{member.department}</p>
                </div>
                
                <div>
                  <h4 className="font-semibold text-gray-900 mb-2">Key Responsibilities:</h4>
                  <ul className="space-y-1">
                    {member.responsibilities.map((responsibility, respIndex) => (
                      <li key={respIndex} className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-teal-600 rounded-full"></div>
                        <span className="text-sm text-gray-600">{responsibility}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Committees */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Board Committees
            </h2>
            <p className="text-xl text-gray-600">
              Specialized committees ensuring focused oversight and expertise
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {committees.map((committee, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200">
                <div className="text-center mb-4">
                  <FileText className="h-12 w-12 text-blue-600 mx-auto mb-4" />
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{committee.name}</h3>
                  <p className="text-teal-600 font-semibold text-sm">Chair: {committee.chair}</p>
                </div>
                
                <div className="space-y-3">
                  <div>
                    <h4 className="font-semibold text-gray-900 text-sm">Purpose:</h4>
                    <p className="text-gray-600 text-sm">{committee.purpose}</p>
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 text-sm">Meeting Frequency:</h4>
                    <p className="text-gray-600 text-sm">{committee.meetings}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Committed to Excellence
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Our strong governance framework ensures we deliver exceptional service while maintaining the highest standards of professional conduct.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="/contact"
              className="bg-teal-600 hover:bg-teal-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-200"
            >
              Contact Us
            </a>
            <a 
              href="/about"
              className="border-2 border-white text-white hover:bg-white hover:text-blue-900 px-8 py-3 rounded-lg font-semibold transition-all duration-200"
            >
              Learn More About Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Governance;