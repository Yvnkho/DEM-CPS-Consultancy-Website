import React from 'react';
import { Target, Eye, Award, TrendingUp } from 'lucide-react';

const About = () => {
  const values = [
    {
      icon: Target,
      title: 'Mission-Driven',
      description: 'We are committed to empowering our clients to achieve their financial aspirations through innovative and sustainable solutions.'
    },
    {
      icon: Eye,
      title: 'Visionary Approach',
      description: 'We envision a future where financial literacy and sustainable growth are accessible to all individuals and businesses.'
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'We maintain the highest standards of professional service and ethical practice in all our engagements.'
    },
    {
      icon: TrendingUp,
      title: 'Growth Focus',
      description: 'Our strategies are designed to foster long-term sustainable growth and financial stability for our clients.'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-blue-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">About Dem CPS Financial Consultancy</h1>
            <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto">
              Your trusted partner in financial excellence and sustainable growth
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">Our Mission</h2>
            <p className="text-xl text-gray-600 leading-relaxed mb-12">
              At Dem CPS Financial Consultancy, our mission is to <strong>empower individuals and 
              businesses to achieve their financial aspirations</strong> by providing innovative solutions 
              that foster sustainable growth and financial literacy. We believe that with the right 
              guidance and expertise, every client can unlock their full financial potential.
            </p>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Core Values</h2>
            <p className="text-xl text-gray-600">
              The principles that guide everything we do
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="bg-white p-8 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 text-center">
                <div className="bg-teal-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                  <value.icon className="h-8 w-8 text-teal-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Company Background */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Our Story & Expertise
              </h2>
              <div className="space-y-6 text-gray-600">
                <p className="text-lg">
                  Dem CPS Financial Consultancy was founded with a vision to bridge the gap 
                  between complex financial challenges and practical, sustainable solutions. 
                  Our team of experienced professionals brings together decades of combined 
                  expertise in accounting, tax advisory, auditing, and financial planning.
                </p>
                <p className="text-lg">
                  We understand that every client's financial journey is unique, which is why 
                  we take a personalized approach to every engagement. Whether you're an 
                  individual seeking to optimize your tax position or a business looking to 
                  streamline your financial operations, we have the expertise to guide you.
                </p>
                <p className="text-lg">
                  Our commitment to professional excellence and ethical practice has earned us 
                  the trust of numerous clients across various industries. We continue to evolve 
                  our services to meet the changing needs of the modern financial landscape.
                </p>
              </div>
            </div>
            
            <div className="bg-blue-50 p-8 rounded-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">Why Choose Us?</h3>
              <ul className="space-y-4">
                {[
                  'Experienced team of 6 senior partners',
                  'Comprehensive range of financial services',
                  'Personalized approach to client needs',
                  'Proven track record of client success',
                  'Commitment to financial literacy education',
                  'Innovative solutions for modern challenges'
                ].map((item, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <div className="bg-teal-600 w-2 h-2 rounded-full mt-2 flex-shrink-0"></div>
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Partner with Us?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Discover how our expertise can help you achieve your financial goals and build a sustainable future.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="/contact"
              className="bg-teal-600 hover:bg-teal-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-200"
            >
              Get Started Today
            </a>
            <a 
              href="/services"
              className="border-2 border-white text-white hover:bg-white hover:text-blue-900 px-8 py-3 rounded-lg font-semibold transition-all duration-200"
            >
              View Our Services
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;