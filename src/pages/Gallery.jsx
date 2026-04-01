import { useState, useMemo } from 'react';
import SectionHeading from '../components/SectionHeading';
import Lightbox from '../components/Lightbox';
import { villaImages } from '../data/villaData';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const categories = ['all', 'exterior', 'interior', 'pool', 'bedroom'];

function GalleryImage({ image, index, onClick, delay }) {
  const [ref, isVisible] = useScrollAnimation(0.05);

  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <button
        onClick={() => onClick(index)}
        className="group relative overflow-hidden rounded-lg w-full aspect-[4/3] cursor-pointer block"
      >
        <img
          src={image.src}
          alt={image.alt}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-300 flex items-center justify-center">
          <svg className="w-10 h-10 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform scale-75 group-hover:scale-100" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
          </svg>
        </div>
      </button>
    </div>
  );
}

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filteredImages = useMemo(
    () => activeCategory === 'all' ? villaImages : villaImages.filter(img => img.category === activeCategory),
    [activeCategory]
  );

  return (
    <main className="pt-24">
      <section className="section-padding bg-white dark:bg-gray-950">
        <div className="container-main">
          <SectionHeading
            title="Gallery"
            subtitle="Take a visual tour of Villa Anela and its stunning surroundings."
          />

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-full text-sm font-medium capitalize transition-all duration-300
                  ${activeCategory === cat
                    ? 'bg-primary-600 text-white shadow-md'
                    : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Image Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredImages.map((image, i) => (
              <GalleryImage
                key={image.id}
                image={image}
                index={i}
                onClick={setLightboxIndex}
                delay={i * 80}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <Lightbox
          images={filteredImages}
          currentIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onPrev={() => setLightboxIndex(prev => Math.max(0, prev - 1))}
          onNext={() => setLightboxIndex(prev => Math.min(filteredImages.length - 1, prev + 1))}
        />
      )}
    </main>
  );
}
