import { useScrollAnimation } from '../hooks/useScrollAnimation';

export default function SectionHeading({ title, subtitle, light = false }) {
  const [ref, isVisible] = useScrollAnimation();

  return (
    <div
      ref={ref}
      className={`text-center mb-12 md:mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
    >
      <h2 className={`text-3xl md:text-4xl lg:text-5xl font-serif font-semibold mb-4 ${light ? 'text-white' : 'text-gray-900 dark:text-white'}`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`text-lg max-w-2xl mx-auto ${light ? 'text-gray-300' : 'text-gray-600 dark:text-gray-400'}`}>
          {subtitle}
        </p>
      )}
      <div className={`w-20 h-0.5 mx-auto mt-6 ${light ? 'bg-primary-400' : 'bg-primary-500'}`} />
    </div>
  );
}
