import React, { useState } from 'react';
import { Calendar, MapPin, Clock, Users, ArrowRight, Filter } from 'lucide-react';

const Events = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');

  const events = [
    {
      id: 1,
      title: 'Annual Tax Planning Workshop 2025',
      date: '2025-03-15',
      time: '09:00 AM - 4:00 PM',
      location: 'Sunbird Capital Hotel, Lilongwe',
      category: 'Workshop',
      status: 'upcoming',
      description: 'Comprehensive workshop covering the latest tax regulations and planning strategies for businesses and individuals.',
      capacity: 50,
      registered: 32,
      image: 'https://images.pexels.com/photos/6863183/pexels-photo-6863183.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      id: 2,
      title: 'Digital Accounting Systems Seminar',
      date: '2025-02-28',
      time: '2:00 PM - 5:00 PM',
      location: 'Dem CPS Training Center, Blantyre',
      category: 'Seminar',
      status: 'upcoming',
      description: 'Learn about the latest digital accounting tools and how to implement them in your business operations.',
      capacity: 30,
      registered: 18,
      image: 'https://images.pexels.com/photos/590020/pexels-photo-590020.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      id: 3,
      title: 'Small Business Finance Clinic',
      date: '2025-02-20',
      time: '10:00 AM - 12:00 PM',
      location: 'Crossroads Hotel, Blantyre',
      category: 'Clinic',
      status: 'upcoming',
      description: 'Free consultation clinic for small business owners seeking financial advice and guidance.',
      capacity: 25,
      registered: 25,
      image: 'https://images.pexels.com/photos/3760067/pexels-photo-3760067.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      id: 4,
      title: 'Year-End Financial Planning Conference',
      date: '2024-12-15',
      time: '8:00 AM - 5:00 PM',
      location: 'Bingu International Convention Centre',
      category: 'Conference',
      status: 'completed',
      description: 'Annual conference focusing on year-end financial strategies and tax optimization techniques.',
      capacity: 100,
      registered: 95,
      image: 'https://images.pexels.com/photos/6801648/pexels-photo-6801648.jpeg?auto=compress&cs=tinysrgb&w=800'
    },
    {
      id: 5,
      title: 'QuickBooks Training Session',
      date: '2024-11-28',
      time: '9:00 AM - 3:00 PM',
      location: 'Dem CPS Training Center, Lilongwe',
      category: 'Training',
      status: 'completed',
      description: 'Hands-on training session for QuickBooks accounting software implementation and usage.',
      capacity: 20,
      registered: 20,
      image: 'https://images.pexels.com/photos/6863515/pexels-photo-6863515.jpeg?auto=compress&cs=tinysrgb&w=800'
    }
  ];

  const categories = ['All', 'Workshop', 'Seminar', 'Conference', 'Training', 'Clinic'];

  const filteredEvents = events.filter(event => {
    return selectedCategory === 'All' || event.category === selectedCategory;
  });

  const upcomingEvents = filteredEvents.filter(event => event.status === 'upcoming');
  const pastEvents = filteredEvents.filter(event => event.status === 'completed');

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'upcoming':
        return 'bg-green-100 text-green-800';
      case 'completed':
        return 'bg-gray-100 text-gray-800';
      default:
        return 'bg-blue-100 text-blue-800';
    }
  };

  const EventCard = ({ event }: { event: any }) => (
    <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 overflow-hidden">
      <div className="aspect-w-16 aspect-h-9">
        <img
          src={event.image}
          alt={event.title}
          className="w-full h-48 object-cover"
        />
      </div>
      
      <div className="p-6">
        <div className="flex items-center justify-between mb-3">
          <span className={`px-2.5 py-0.5 rounded text-xs font-medium ${getStatusColor(event.status)}`}>
            {event.status === 'upcoming' ? 'Upcoming' : 'Completed'}
          </span>
          <span className="bg-teal-100 text-teal-800 text-xs font-medium px-2.5 py-0.5 rounded">
            {event.category}
          </span>
        </div>
        
        <h3 className="text-xl font-bold text-gray-900 mb-3">{event.title}</h3>
        
        <div className="space-y-2 mb-4">
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <Calendar size={16} />
            <span>{formatDate(event.date)}</span>
          </div>
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <Clock size={16} />
            <span>{event.time}</span>
          </div>
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <MapPin size={16} />
            <span>{event.location}</span>
          </div>
          <div className="flex items-center space-x-2 text-sm text-gray-600">
            <Users size={16} />
            <span>{event.registered}/{event.capacity} registered</span>
          </div>
        </div>
        
        <p className="text-gray-600 mb-4 text-sm">{event.description}</p>
        
        <div className="flex items-center justify-between">
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-teal-600 h-2 rounded-full" 
              style={{ width: `${(event.registered / event.capacity) * 100}%` }}
            ></div>
          </div>
          {event.status === 'upcoming' && (
            <button className="ml-4 text-blue-900 hover:text-teal-600 font-medium flex items-center space-x-1 transition-colors duration-200 whitespace-nowrap">
              <span>Register</span>
              <ArrowRight size={16} />
            </button>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-blue-900 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">Events</h1>
            <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto">
              Join our professional development events, workshops, and training sessions
            </p>
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Filter size={20} className="text-gray-600" />
              <span className="text-gray-700 font-medium">Filter by category:</span>
            </div>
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

      {/* Upcoming Events */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Upcoming Events
            </h2>
            <p className="text-xl text-gray-600">
              Don't miss these exciting opportunities to enhance your financial knowledge
            </p>
          </div>
          
          {upcomingEvents.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-xl text-gray-600">No upcoming events in this category.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {upcomingEvents.map((event) => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Past Events */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Past Events
            </h2>
            <p className="text-xl text-gray-600">
              See what we've accomplished and the knowledge we've shared
            </p>
          </div>
          
          {pastEvents.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-xl text-gray-600">No past events in this category.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {pastEvents.map((event) => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-20 bg-blue-900 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Stay Updated on Our Events
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Subscribe to our newsletter to be the first to know about upcoming events and workshops.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email address"
              className="flex-1 px-4 py-3 rounded-lg text-gray-900 focus:ring-2 focus:ring-teal-500 focus:outline-none"
            />
            <button className="bg-teal-600 hover:bg-teal-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors duration-200 whitespace-nowrap">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Events;