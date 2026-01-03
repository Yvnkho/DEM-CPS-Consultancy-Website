import React from 'react';
import { Calculator, FileText, Presentation as PresentationChart, GraduationCap, Shield, Package } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Calculator,
      title: 'Tax Advisory Services',
      description: 'Comprehensive tax planning and advisory services to optimize your tax position and ensure compliance with all regulations.',
      features: [
        'Personal tax planning and preparation',
        'Corporate tax strategy and compliance',
        'Tax optimization consultation',
        'Regulatory compliance guidance',
        'Tax risk assessment and mitigation'
      ]
    },
    {
      icon: FileText,
      title: 'Preparation of Accounts/Ledgers',
      description: 'Professional bookkeeping and accounting services to maintain accurate financial records and support business decision-making.',
      features: [
        'Complete bookkeeping services',
        'Financial statement preparation',
        'General ledger maintenance',
        'Accounts payable and receivable management',
        'Monthly financial reporting'
      ]
    },
    {
      icon: PresentationChart,
      title: 'Loan/Investment Application Preparation',
      description: 'Expert assistance in preparing compelling loan applications and investment presentations to secure funding for your business.',
      features: [
        'Business plan development',
        'Financial projection modeling',
        'Loan application preparation',
        'Investment presentation creation',
        'Due diligence support'
      ]
    },
    {
      icon: GraduationCap,
      title: 'Teaching Accounting Software',
      description: 'Comprehensive training programs to help you and your team master popular accounting software platforms.',
      features: [
        'QuickBooks training and setup',
        'Sage accounting software instruction',
        'Excel for accounting training',
        'Custom software training solutions',
        'Ongoing support and consultation'
      ]
    },
    {
      icon: Shield,
      title: 'Professional Auditing',
      description: 'Independent auditing services to ensure accuracy, compliance, and transparency in your financial reporting.',
      features: [
        'External audit services',
        'Internal audit consulting',
        'Compliance auditing',
        'Risk assessment and management',
        'Audit report preparation'
      ]
    },
    {
      icon: Package,
      title: 'Stock Taking Services',
      description: 'Accurate inventory management and stock valuation services to optimize your inventory processes.',
      features: [
        'Physical inventory counting',
        'Inventory valuation services',
        'Stock reconciliation',
        'Inventory management system setup',
        'Regular stock monitoring'
      ]
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-blue-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Our Professional Services</h1>
            <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto">
              Comprehensive financial solutions designed to meet all your accounting and consultancy needs
            </p>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              What We Offer
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Our comprehensive suite of services is designed to support your financial success 
              at every stage of your journey.
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {services.map((service, index) => (
              <div key={index} className="bg-white border border-gray-200 rounded-lg p-8 hover:shadow-lg transition-shadow duration-200">
                <div className="flex items-start space-x-4">
                  <div className="bg-teal-100 p-3 rounded-lg flex-shrink-0">
                    <service.icon className="h-8 w-8 text-teal-600" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-gray-900 mb-3">{service.title}</h3>
                    <p className="text-gray-600 mb-6">{service.description}</p>
                    <ul className="space-y-2">
                      {service.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-start space-x-3">
                          <div className="bg-teal-600 w-2 h-2 rounded-full mt-2 flex-shrink-0"></div>
                          <span className="text-gray-700">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Process
            </h2>
            <p className="text-xl text-gray-600">
              How we work with you to deliver exceptional results
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              {
                step: '01',
                title: 'Initial Consultation',
                description: 'We begin with a comprehensive consultation to understand your specific needs and financial goals.'
              },
              {
                step: '02',
                title: 'Strategic Planning',
                description: 'Our team develops a customized strategy tailored to your unique situation and objectives.'
              },
              {
                step: '03',
                title: 'Implementation',
                description: 'We execute the plan with precision, keeping you informed every step of the way.'
              },
              {
                step: '04',
                title: 'Ongoing Support',
                description: 'We provide continuous support and regular reviews to ensure sustained success.'
              }
            ].map((process, index) => (
              <div key={index} className="text-center">
                <div className="bg-blue-900 text-white w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                  {process.step}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{process.title}</h3>
                <p className="text-gray-600">{process.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Let us help you navigate your financial challenges and achieve your business goals with our expert services.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="/contact"
              className="bg-teal-600 hover:bg-teal-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-200"
            >
              Schedule a Consultation
            </a>
            <a 
              href="/team"
              className="border-2 border-white text-white hover:bg-white hover:text-blue-900 px-8 py-3 rounded-lg font-semibold transition-all duration-200"
            >
              Meet Our Team
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;