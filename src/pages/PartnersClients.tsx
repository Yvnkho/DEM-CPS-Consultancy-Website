import React from 'react';
import { Building2, Handshake, Award, Users, TrendingUp, Globe } from 'lucide-react';

const PartnersClients = () => {
  const partners = [
    {
      name: 'Malawi Institute of Certified Public Accountants (MICPA)',
      type: 'Professional Body',
      description: 'Our senior partners are certified members of MICPA, ensuring adherence to the highest professional standards.',
      logo: Building2
    },
    {
      name: 'International Federation of Accountants (IFAC)',
      type: 'Global Network',
      description: 'Connected to global accounting standards and best practices through IFAC membership.',
      logo: Globe
    },
    {
      name: 'Malawi Revenue Authority (MRA)',
      type: 'Regulatory Partner',
      description: 'Authorized tax agents working closely with MRA for seamless tax compliance services.',
      logo: Award
    }
  ];

  const clientCategories = [
    {
      category: 'Manufacturing & Industrial',
      icon: Building2,
      clients: [
        'ABC Manufacturing Ltd',
        'Industrial Solutions MW',
        'Modern Construction Co',
        'Steel Works Malawi',
        'Packaging Industries Ltd'
      ]
    },
    {
      category: 'Financial Services',
      icon: TrendingUp,
      clients: [
        'Capital Finance Bank',
        'Micro Finance Solutions',
        'Investment Advisory Group',
        'Insurance Brokers MW',
        'Credit Union Network'
      ]
    },
    {
      category: 'Agriculture & Trading',
      icon: Users,
      clients: [
        'Green Valley Farms',
        'Sunrise Trading Co',
        'Agricultural Exports Ltd',
        'Commodity Trading MW',
        'Farmers Cooperative Union'
      ]
    },
    {
      category: 'Technology & Services',
      icon: Globe,
      clients: [
        'Tech Solutions MW',
        'Digital Services Ltd',
        'IT Consultancy Group',
        'Software Development Co',
        'Telecommunications MW'
      ]
    },
    {
      category: 'Hospitality & Tourism',
      icon: Handshake,
      clients: [
        'Heritage Hotels',
        'Tourism Services Ltd',
        'Restaurant Chain MW',
        'Travel & Tours Co',
        'Conference Centers Ltd'
      ]
    },
    {
      category: 'Healthcare & Education',
      icon: Award,
      clients: [
        'Private Healthcare Group',
        'Medical Supplies Ltd',
        'Educational Services MW',
        'Training Institute Ltd',
        'Research Foundation'
      ]
    }
  ];

  const testimonials = [
    {
      quote: "Dem CPS has been instrumental in helping us navigate complex tax regulations and optimize our financial operations. Their expertise is unmatched.",
      author: "John Banda",
      position: "CEO, ABC Manufacturing Ltd",
      company: "Manufacturing Sector"
    },
    {
      quote: "The loan preparation services provided by Dem CPS helped us secure the funding we needed for expansion. Professional and thorough.",
      author: "Mary Phiri",
      position: "Managing Director, Green Valley Farms",
      company: "Agriculture Sector"
    },
    {
      quote: "Their accounting software training transformed our financial processes. The team is knowledgeable and patient in their approach.",
      author: "David Mwale",
      position: "Finance Manager, Tech Solutions MW",
      company: "Technology Sector"
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-blue-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Partners & Clients</h1>
            <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto">
              Building strong relationships with industry leaders and trusted partners
            </p>
          </div>
        </div>
      </section>

      {/* Strategic Partners */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Strategic Partners
            </h2>
            <p className="text-xl text-gray-600">
              Collaborating with leading organizations to deliver exceptional service
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {partners.map((partner, index) => (
              <div key={index} className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 text-center">
                <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                  <partner.logo className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{partner.name}</h3>
                <p className="text-teal-600 font-semibold mb-4">{partner.type}</p>
                <p className="text-gray-600">{partner.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Client Portfolio */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Diverse Client Portfolio
            </h2>
            <p className="text-xl text-gray-600">
              Serving clients across multiple industries with tailored financial solutions
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {clientCategories.map((category, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="bg-teal-100 p-2 rounded-lg">
                    <category.icon className="h-6 w-6 text-teal-600" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">{category.category}</h3>
                </div>
                <ul className="space-y-2">
                  {category.clients.map((client, clientIndex) => (
                    <li key={clientIndex} className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-teal-600 rounded-full"></div>
                      <span className="text-gray-700">{client}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Client Testimonials */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              What Our Clients Say
            </h2>
            <p className="text-xl text-gray-600">
              Hear from the businesses we've helped achieve their financial goals
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-blue-50 p-8 rounded-lg">
                <div className="text-4xl text-blue-900 mb-4">"</div>
                <p className="text-gray-700 mb-6 italic">{testimonial.quote}</p>
                <div>
                  <p className="font-semibold text-gray-900">{testimonial.author}</p>
                  <p className="text-sm text-gray-600">{testimonial.position}</p>
                  <p className="text-sm text-teal-600">{testimonial.company}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partnership Opportunities */}
      <section className="py-20 bg-blue-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Interested in Partnering with Us?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            We're always looking for strategic partnerships that can benefit our clients and expand our service offerings.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="/contact"
              className="bg-teal-600 hover:bg-teal-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-200"
            >
              Explore Partnership
            </a>
            <a 
              href="/services"
              className="border-2 border-white text-white hover:bg-white hover:text-blue-900 px-8 py-3 rounded-lg font-semibold transition-all duration-200"
            >
              Our Services
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PartnersClients;