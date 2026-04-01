import { Link } from 'react-router-dom';
import { contactInfo } from '../data/villaData';

export default function Footer() {
  return (
    <footer className="bg-gray-900 dark:bg-gray-950 text-gray-300">
      <div className="container-main section-padding">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <h3 className="text-white text-2xl font-serif mb-4">Villa Anela</h3>
            <p className="text-sm leading-relaxed text-gray-400">
              A luxurious tropical retreat in the heart of Puerto Princesa, Palawan.
              Experience the perfect blend of modern comfort and island paradise living.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white text-lg font-serif mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              {[
                { to: '/', label: 'Home' },
                { to: '/gallery', label: 'Gallery' },
                { to: '/villa', label: 'The Villa' },
                { to: '/booking', label: 'Book Now' },
                { to: '/contact', label: 'Contact' },
              ].map(link => (
                <li key={link.to}>
                  <Link to={link.to} className="hover:text-primary-400 transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white text-lg font-serif mb-4">Contact</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>{contactInfo.address}</li>
              <li>{contactInfo.phone}</li>
              <li>{contactInfo.email}</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-sm text-gray-500">
          <p>&copy; {new Date().getFullYear()} Villa Anela. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
