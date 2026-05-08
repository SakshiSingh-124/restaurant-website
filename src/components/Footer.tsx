import { MapPin, Phone, Mail, Instagram, Facebook } from 'lucide-react';
import { businessInfo, services } from '../data';

export default function Footer() {
  return (
    <footer id="contact" className="bg-zinc-900 border-t border-zinc-800 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          
          {/* Brand Info */}
          <div className="space-y-6">
            <h3 className="font-serif text-2xl font-bold tracking-wider text-white">{businessInfo.name}</h3>
            <p className="text-zinc-400 leading-relaxed pr-4">
              {businessInfo.tagline}. Serving the best and authentic dhaba style food in Kanpur.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center text-zinc-400 hover:bg-brand-orange hover:text-white transition-all">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-zinc-800 flex items-center justify-center text-zinc-400 hover:bg-brand-orange hover:text-white transition-all">
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Contact Details */}
          <div className="space-y-6">
            <h4 className="text-white font-bold tracking-widest uppercase text-sm">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3 text-zinc-400">
                <MapPin className="w-5 h-5 text-brand-orange shrink-0 mt-0.5" />
                <span>{businessInfo.address}</span>
              </li>
              <li className="flex items-center space-x-3 text-zinc-400">
                <Phone className="w-5 h-5 text-brand-orange shrink-0" />
                <span>{businessInfo.phone}</span>
              </li>
              <li className="flex items-center space-x-3 text-zinc-400">
                <Mail className="w-5 h-5 text-brand-orange shrink-0" />
                <span>{businessInfo.email}</span>
              </li>
            </ul>
          </div>

          {/* Working Hours */}
          <div className="space-y-6">
            <h4 className="text-white font-bold tracking-widest uppercase text-sm">Opening Hours</h4>
            <div className="space-y-2 text-zinc-400">
              <p className="flex justify-between border-b border-zinc-800 pb-2">
                <span>Mon - Sun</span>
                <span>11:00 AM – 11:30 PM</span>
              </p>
            </div>
          </div>

          {/* Services */}
          <div className="space-y-6">
            <h4 className="text-white font-bold tracking-widest uppercase text-sm">Our Services</h4>
            <ul className="grid grid-cols-1 gap-2 text-zinc-400">
              {services.map((service, idx) => (
                <li key={idx} className="flex items-center space-x-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-brand-orange"></div>
                  <span>{service}</span>
                </li>
              ))}
            </ul>
          </div>

        </div>

        <div className="border-t border-zinc-800 pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-zinc-500 text-sm">
            &copy; {new Date().getFullYear()} {businessInfo.name}. All rights reserved under owner {businessInfo.owner}.
          </p>
          <div className="flex space-x-6 text-sm text-zinc-500">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
