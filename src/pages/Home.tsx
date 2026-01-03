import React from 'react';
import { Link } from 'react-router-dom';
import { Calculator, TrendingUp, Shield, Users, ArrowRight, CheckCircle, Award, Target } from 'lucide-react';
import ClientSlider from '../components/ClientSlider';

const Home = () => {
  const features = [
    {
      icon: Calculator,
      title: 'Expert Financial Advisory',
      description: 'Professional guidance for all your financial decisions and tax planning needs.'
    },
    {
      icon: TrendingUp,
      title: 'Growth-Focused Solutions',
      description: 'Innovative strategies designed to foster sustainable business growth and success.'
    },
    {
      icon: Shield,
      title: 'Trusted Expertise',
      description: 'Reliable accounting and auditing services backed by years of professional experience.'
    },
    {
      icon: Users,
      title: 'Personalized Service',
      description: 'Tailored financial solutions that meet your unique business and personal requirements.'
    }
  ];

  const successStories = [
    {
      title: 'Manufacturing Company Saves 40% on Tax Liability',
      description: 'Through strategic tax planning and restructuring, we helped ABC Manufacturing reduce their annual tax burden significantly.',
      category: 'Tax Advisory',
      impact: '40% Tax Savings',
      image: 'https://images.pexels.com/photos/3760067/pexels-photo-3760067.jpeg?auto=compress&cs=tinysrgb&w=600'
    },
    {
      title: 'Small Business Secures $500K Loan for Expansion',
      description: 'Our comprehensive loan preparation services helped Green Valley Farms secure funding for their expansion project.',
      category: 'Loan Preparation',
      impact: '$500K Secured',
      image: 'https://images.pexels.com/photos/6863183/pexels-photo-6863183.jpeg?auto=compress&cs=tinysrgb&w=600'
    },
    {
      title: 'Tech Startup Streamlines Financial Operations',
      description: 'We implemented modern accounting systems and trained their team, improving efficiency by 60%.',
      category: 'System Implementation',
      impact: '60% Efficiency Gain',
      image: 'https://images.pexels.com/photos/590020/pexels-photo-590020.jpeg?auto=compress&cs=tinysrgb&w=600'
    }
  ];

  const stats = [
    { number: '200+', label: 'Satisfied Clients' },
    { number: '75+', label: 'Years Combined Experience' },
    { number: '6', label: 'Senior Partners' },
    { number: '24/7', label: 'Support Available' }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section - Footer blue */}
      <section className="bg-blue-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Empowering Your
              <span className="text-teal-300"> Financial Future</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100 max-w-3xl mx-auto">
              Professional accounting and financial consultancy services designed to help 
              individuals and businesses achieve sustainable growth and financial literacy.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link 
                to="/services"
                className="bg-teal-600 hover:bg-teal-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-200 flex items-center justify-center space-x-2"
              >
                <span>Explore Our Services</span>
                <ArrowRight size={20} />
              </Link>
              <Link 
                to="/contact"
                className="border-2 border-white text-white hover:bg-white hover:text-slate-700 px-8 py-3 rounded-lg font-semibold transition-all duration-200"
              >
                Get in Touch
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ClientSlider />
        </div>
      </section>

      {/* Success Stories Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Success Stories
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Real results from real clients - discover how we've helped businesses achieve their financial goals
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {successStories.map((story, index) => (
              <div key={index} className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 overflow-hidden">
                <div className="aspect-w-16 aspect-h-9">
                  <img
                    src={story.image}
                    alt={story.title}
                    className="w-full h-48 object-cover"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="bg-teal-100 text-teal-800 text-xs font-medium px-2.5 py-0.5 rounded">
                      {story.category}
                    </span>
                    <div className="flex items-center space-x-1">
                      <Award className="h-4 w-4 text-yellow-500" />
                      <span className="text-sm font-semibold text-gray-900">{story.impact}</span>
                    </div>
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-3">{story.title}</h3>
                  <p className="text-gray-600 text-sm">{story.description}</p>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center">
            <Link 
              to="/news"
              className="bg-slate-700 hover:bg-slate-800 text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-200 inline-flex items-center space-x-2"
            >
              <span>Read More Success Stories</span>
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Why Choose Dem CPS Financial Consultancy?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              We combine professional expertise with personalized service to deliver 
              exceptional financial solutions for our clients.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center p-6 rounded-lg hover:shadow-lg hover:bg-white transition-all duration-200">
                <div className="bg-teal-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="h-8 w-8 text-teal-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20 bg-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Our Core Services
            </h2>
            <p className="text-xl text-gray-600">
              Comprehensive financial solutions tailored to your needs
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              'Tax Advisory Services',
              'Preparation of Accounts/Ledgers',
              'Loan/Investment Applications',
              'Accounting Software Training',
              'Professional Auditing',
              'Stock Taking Services'
            ].map((service, index) => (
              <div key={index} className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-6 w-6 text-teal-600" />
                  <h3 className="font-semibold text-gray-900">{service}</h3>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link 
              to="/services"
              className="bg-slate-700 hover:bg-slate-800 text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-200 inline-flex items-center space-x-2"
            >
              <span>View All Services</span>
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-slate-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to Transform Your Financial Future?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Let our experienced team of financial professionals guide you towards 
            sustainable growth and financial success.
          </p>
          <Link 
            to="/contact"
            className="bg-teal-600 hover:bg-teal-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors duration-200 inline-flex items-center space-x-2"
          >
            <span>Start Your Journey Today</span>
            <ArrowRight size={20} />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;