import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import SectionHeading from '../components/SectionHeading';
import { amenities, villaImages } from '../data/villaData';

function AnimatedCard({ children, delay = 0 }) {
  const [ref, isVisible] = useScrollAnimation(0.1);
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
}

function QuickBookingWidget() {
  const navigate = useNavigate();
  const [checkIn, setCheckIn] = useState('');
  const [checkOut, setCheckOut] = useState('');
  const [guests, setGuests] = useState('2');

  const handleSearch = (e) => {
    e.preventDefault();
    navigate('/booking');
  };

  return (
    <form onSubmit={handleSearch} className="bg-white/95 dark:bg-gray-900/95 backdrop-blur-md rounded-2xl shadow-2xl p-4 md:p-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
        <div>
          <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1 uppercase tracking-wider">Check-in</label>
          <input
            type="date"
            value={checkIn}
            onChange={e => setCheckIn(e.target.value)}
            className="w-full px-3 py-2.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-transparent text-gray-900 dark:text-white text-sm focus:ring-2 focus:ring-primary-500 outline-none transition-all"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1 uppercase tracking-wider">Check-out</label>
          <input
            type="date"
            value={checkOut}
            onChange={e => setCheckOut(e.target.value)}
            className="w-full px-3 py-2.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-transparent text-gray-900 dark:text-white text-sm focus:ring-2 focus:ring-primary-500 outline-none transition-all"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1 uppercase tracking-wider">Guests</label>
          <select
            value={guests}
            onChange={e => setGuests(e.target.value)}
            className="w-full px-3 py-2.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-transparent text-gray-900 dark:text-white text-sm focus:ring-2 focus:ring-primary-500 outline-none transition-all"
          >
            {[1,2,3,4,5,6,7,8].map(n => (
              <option key={n} value={n}>{n} {n === 1 ? 'Guest' : 'Guests'}</option>
            ))}
          </select>
        </div>
        <div className="flex items-end">
          <button
            type="submit"
            className="w-full bg-accent-500 hover:bg-accent-600 text-white py-2.5 px-6 rounded-lg font-medium transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0 text-sm"
          >
            Check Availability
          </button>
        </div>
      </div>
    </form>
  );
}

export default function Home() {
  const featuredAmenities = amenities.slice(0, 6);

  return (
    <>
      {/* Hero Section */}
      <section className="relative h-screen min-h-[700px] flex flex-col items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={villaImages[0].src}
            alt="Villa Anela"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/20 to-black/70" />
        </div>
        <div className="relative z-10 text-center text-white px-4 max-w-5xl mx-auto flex-1 flex flex-col items-center justify-center">
          <p className="text-sm md:text-base uppercase tracking-[0.3em] mb-4 animate-fade-in text-primary-200 font-medium">
            Puerto Princesa, Palawan
          </p>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-semibold mb-6 animate-slide-up leading-tight">
            Villa Anela
          </h1>
          <p className="text-lg md:text-xl text-gray-200 max-w-2xl mx-auto mb-10 animate-fade-in-delay leading-relaxed">
            Your private tropical paradise in the heart of the Philippines' last frontier.
            Crystal waters, white sand, and luxury await.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up-delay">
            <Link to="/booking" className="btn-accent text-lg px-10 py-4">
              Book Your Stay
            </Link>
            <Link to="/villa" className="btn-outline border-white text-white hover:bg-white hover:text-gray-900 text-lg px-10 py-4">
              Explore Villa
            </Link>
          </div>
        </div>

        {/* Quick Booking Widget overlapping hero bottom */}
        <div className="relative z-10 w-full max-w-4xl mx-auto px-4 mb-8 animate-slide-up-delay">
          <QuickBookingWidget />
        </div>
      </section>

      {/* Introduction Section */}
      <section className="section-padding bg-white dark:bg-gray-950">
        <div className="container-main">
          <SectionHeading
            title="Welcome to Paradise"
            subtitle="Nestled in the stunning natural beauty of Palawan, Villa Anela offers an unforgettable tropical escape where luxury meets island life."
          />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mt-8">
            <AnimatedCard>
              <div className="space-y-6 text-gray-600 dark:text-gray-400">
                <p className="text-lg leading-relaxed">
                  Villa Anela is more than just a vacation rental — it's an experience. Set amid lush
                  tropical gardens just minutes from Puerto Princesa's pristine beaches, this meticulously
                  designed villa seamlessly blends contemporary comfort with authentic Filipino hospitality.
                </p>
                <p className="leading-relaxed">
                  With four spacious bedrooms, a private infinity pool, and easy access to Palawan's
                  world-renowned Underground River and Honda Bay island-hopping tours, Villa Anela provides
                  the perfect setting for families, couples, or groups seeking an exclusive tropical retreat.
                </p>
                <Link to="/villa" className="btn-primary inline-block">
                  Discover More
                </Link>
              </div>
            </AnimatedCard>
            <AnimatedCard delay={200}>
              <div className="grid grid-cols-2 gap-4">
                <img src={villaImages[1].src} alt="Villa pool" className="rounded-lg shadow-lg w-full h-48 object-cover" />
                <img src={villaImages[2].src} alt="Villa interior" className="rounded-lg shadow-lg w-full h-48 object-cover mt-8" />
                <img src={villaImages[3].src} alt="Villa bedroom" className="rounded-lg shadow-lg w-full h-48 object-cover" />
                <img src={villaImages[4].src} alt="Villa dining" className="rounded-lg shadow-lg w-full h-48 object-cover mt-8" />
              </div>
            </AnimatedCard>
          </div>
        </div>
      </section>

      {/* Features / Amenities Highlight */}
      <section className="section-padding bg-gray-50 dark:bg-gray-900">
        <div className="container-main">
          <SectionHeading
            title="Island Living, Elevated"
            subtitle="Everything you need for a perfect tropical vacation, and more."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredAmenities.map((amenity, i) => (
              <AnimatedCard key={amenity.name} delay={i * 100}>
                <div className="bg-white dark:bg-gray-800 rounded-xl p-8 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 text-center group">
                  <span className="text-4xl block mb-4 group-hover:scale-110 transition-transform duration-300">
                    {amenity.icon}
                  </span>
                  <h3 className="text-xl font-serif font-semibold text-gray-900 dark:text-white mb-2">
                    {amenity.name}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm">
                    {amenity.description}
                  </p>
                </div>
              </AnimatedCard>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/villa" className="btn-outline">View All Amenities</Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 md:py-32 overflow-hidden">
        <div className="absolute inset-0">
          <img src={villaImages[10].src} alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-primary-900/80 to-primary-800/60" />
        </div>
        <div className="relative z-10 text-center text-white px-4">
          <AnimatedCard>
            <h2 className="text-3xl md:text-5xl font-serif font-semibold mb-6">
              Ready for Your Island Escape?
            </h2>
            <p className="text-lg text-primary-100 max-w-xl mx-auto mb-10">
              Book your stay at Villa Anela and experience the magic of Palawan — turquoise lagoons, limestone cliffs, and unforgettable sunsets.
            </p>
            <Link to="/booking" className="btn-accent text-lg px-12 py-4">
              Check Availability
            </Link>
          </AnimatedCard>
        </div>
      </section>
    </>
  );
}
