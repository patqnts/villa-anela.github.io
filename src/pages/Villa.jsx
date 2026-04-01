import { Link } from 'react-router-dom';
import SectionHeading from '../components/SectionHeading';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { amenities, rooms, pricing, villaImages } from '../data/villaData';

function AnimatedCard({ children, delay = 0 }) {
  const [ref, isVisible] = useScrollAnimation(0.05);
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

export default function Villa() {
  return (
    <main className="pt-24">
      {/* Hero Banner */}
      <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={villaImages[0].src} alt="Villa Anela" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-primary-900/60 to-black/50" />
        </div>
        <div className="relative z-10 text-center text-white px-4">
          <p className="text-sm uppercase tracking-[0.25em] text-primary-200 mb-3 font-medium">Puerto Princesa, Palawan</p>
          <h1 className="text-4xl md:text-6xl font-serif font-semibold mb-4">The Villa</h1>
          <p className="text-lg text-gray-300 max-w-xl mx-auto">
            Discover every detail of your tropical island escape
          </p>
        </div>
      </section>

      {/* Description */}
      <section className="section-padding bg-white dark:bg-gray-950">
        <div className="container-main">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <AnimatedCard>
              <div className="space-y-6">
                <h2 className="text-3xl md:text-4xl font-serif font-semibold text-gray-900 dark:text-white">
                  A Home Away From Home
                </h2>
                <div className="w-16 h-0.5 bg-primary-500" />
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-lg">
                  Villa Anela is a beautifully appointed four-bedroom villa in Puerto Princesa, Palawan.
                  With its tropical architecture, modern amenities, and lush garden surroundings,
                  it's the perfect destination for those seeking luxury, privacy, and adventure in
                  the Philippines' most pristine island paradise.
                </p>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                  The villa spans 250 square meters across two levels, featuring an open-plan living area with
                  floor-to-ceiling windows, a designer kitchen, and a spacious terrace with an infinity pool
                  surrounded by tropical gardens and native palms.
                </p>
                <div className="flex gap-8 pt-4">
                  <div className="text-center">
                    <span className="text-3xl font-serif font-semibold text-primary-600">4</span>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Bedrooms</p>
                  </div>
                  <div className="text-center">
                    <span className="text-3xl font-serif font-semibold text-primary-600">3</span>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Bathrooms</p>
                  </div>
                  <div className="text-center">
                    <span className="text-3xl font-serif font-semibold text-primary-600">8</span>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Guests</p>
                  </div>
                  <div className="text-center">
                    <span className="text-3xl font-serif font-semibold text-primary-600">250</span>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">m²</p>
                  </div>
                </div>
              </div>
            </AnimatedCard>
            <AnimatedCard delay={200}>
              <img
                src={villaImages[1].src}
                alt="Villa pool area"
                className="rounded-2xl shadow-2xl w-full h-[400px] object-cover"
              />
            </AnimatedCard>
          </div>
        </div>
      </section>

      {/* Amenities */}
      <section className="section-padding bg-gray-50 dark:bg-gray-900">
        <div className="container-main">
          <SectionHeading
            title="Amenities"
            subtitle="Everything you need for the perfect tropical stay"
          />
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
            {amenities.map((amenity, i) => (
              <AnimatedCard key={amenity.name} delay={i * 60}>
                <div className="bg-white dark:bg-gray-800 rounded-xl p-6 text-center hover:shadow-md transition-all duration-300 hover:-translate-y-1">
                  <span className="text-3xl block mb-3">{amenity.icon}</span>
                  <h3 className="font-semibold text-gray-900 dark:text-white text-sm mb-1">{amenity.name}</h3>
                  <p className="text-gray-500 dark:text-gray-400 text-xs">{amenity.description}</p>
                </div>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      {/* Rooms */}
      <section className="section-padding bg-white dark:bg-gray-950">
        <div className="container-main">
          <SectionHeading
            title="Rooms & Spaces"
            subtitle="Thoughtfully designed spaces for tropical comfort"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {rooms.map((room, i) => (
              <AnimatedCard key={room.name} delay={i * 100}>
                <div className="bg-gray-50 dark:bg-gray-900 rounded-xl p-8 hover:shadow-lg transition-all duration-300">
                  <div className="flex items-start justify-between mb-4">
                    <h3 className="text-xl font-serif font-semibold text-gray-900 dark:text-white">{room.name}</h3>
                    <span className="text-sm text-primary-600 dark:text-primary-400 font-medium bg-primary-50 dark:bg-primary-900/30 px-3 py-1 rounded-full">
                      {room.size}
                    </span>
                  </div>
                  <p className="text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">{room.description}</p>
                  <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                    </svg>
                    <span>{room.beds}</span>
                  </div>
                </div>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="section-padding bg-gray-50 dark:bg-gray-900">
        <div className="container-main">
          <SectionHeading
            title="Pricing"
            subtitle="Transparent rates with no hidden fees"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {pricing.map((tier, i) => (
              <AnimatedCard key={tier.season} delay={i * 100}>
                <div className={`rounded-xl p-8 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-xl
                  ${i === 2 ? 'bg-gradient-to-br from-primary-600 to-primary-700 text-white ring-2 ring-primary-400 ring-offset-2 dark:ring-offset-gray-900' : 'bg-white dark:bg-gray-800'}`}
                >
                  <h3 className={`font-serif text-lg font-semibold mb-1 ${i === 2 ? 'text-white' : 'text-gray-900 dark:text-white'}`}>
                    {tier.season}
                  </h3>
                  <p className={`text-sm mb-6 ${i === 2 ? 'text-primary-100' : 'text-gray-500 dark:text-gray-400'}`}>
                    {tier.period}
                  </p>
                  <div className={`text-3xl font-bold mb-1 ${i === 2 ? 'text-white' : 'text-primary-600 dark:text-primary-400'}`}>
                    {tier.price}
                  </div>
                  <p className={`text-sm ${i === 2 ? 'text-primary-200' : 'text-gray-500 dark:text-gray-400'}`}>
                    {tier.unit}
                  </p>
                </div>
              </AnimatedCard>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/booking" className="btn-accent">Book Now</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
