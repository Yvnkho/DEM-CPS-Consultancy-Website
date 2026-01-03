import React from 'react';
import { Calculator, Phone, Mail, MapPin, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

const Footer = () => {
  const socialLinks = [
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Instagram, href: '#', label: 'Instagram' },
  ];

  return (
    <footer className="bg-blue-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <Calculator className="h-8 w-8" />
              <span className="font-bold text-xl">Dem CPS Financial Consultancy</span>
            </div>
            <p className="text-blue-100 mb-6 max-w-md">
              Empowering individuals and businesses to achieve their financial aspirations 
              through innovative solutions that foster sustainable growth and financial literacy.
            </p>
            
            {/* Social Media Links */}
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  className="bg-blue-800 hover:bg-teal-600 p-2 rounded-full transition-colors duration-200"
                  aria-label={social.label}
                >
                  <social.icon size={20} />
                </a>
              ))}
            </div>
          </div>
          
          <div>
            <h3 className="font-semibold text-lg mb-4">Contact Information</h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <Phone size={16} className="text-teal-400 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-sm">+265 881 687 553</p>
                  <p className="text-sm">+265 990 828 092</p>
                  <p className="text-sm">+265 994 325 380</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Mail size={16} className="text-teal-400 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-sm break-all">dem.cpsfinancialconsultancy@gmail.com</p>
                  <p className="text-sm break-all">dem.cpsfinancialconsultancy@yahoo.com</p>
                </div>
              </div>
            </div>
          </div>
          
          <div>
            <h3 className="font-semibold text-lg mb-4">Our Services</h3>
            <ul className="text-blue-100 space-y-2 text-sm">
              <li>Tax Advisory Services</li>
              <li>Auditing</li>
              <li>Loan Preparation</li>
              <li>Accounting Software Training</li>
              <li>Stock Taking</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-blue-800 mt-8 pt-8 text-center">
          <p className="text-blue-100 text-sm">
            © 2025 Dem CPS Financial Consultancy. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;