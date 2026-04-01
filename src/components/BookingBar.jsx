import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

export default function BookingBar() {
  const [visible, setVisible] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  // Don't show on booking page
  const isBookingPage = location.pathname === '/booking';

  useEffect(() => {
    if (isBookingPage) return;

    const handleScroll = () => {
      // Show after scrolling past hero (roughly 70vh)
      setVisible(window.scrollY > window.innerHeight * 0.6);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isBookingPage]);

  if (isBookingPage) return null;

  return (
    <div className={`fixed bottom-0 left-0 right-0 z-40 transition-all duration-500 ${visible ? 'translate-y-0' : 'translate-y-full'}`}>
      <div className="bg-white/95 dark:bg-gray-900/95 backdrop-blur-md border-t border-gray-200 dark:border-gray-800 shadow-[0_-4px_20px_rgba(0,0,0,0.1)]">
        <div className="container-main px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex items-center justify-between gap-4">
            <div className="hidden sm:block">
              <p className="font-serif font-semibold text-gray-900 dark:text-white">Villa Anela</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">From ₱8,500 / night</p>
            </div>
            <div className="flex items-center gap-3 sm:gap-4 w-full sm:w-auto">
              <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                <svg className="w-4 h-4 text-accent-500" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
                <span className="hidden md:inline">Palawan's Best Kept Secret</span>
              </div>
              <button
                onClick={() => navigate('/booking')}
                className="btn-accent px-6 py-2.5 text-sm sm:px-8 sm:py-3 sm:text-base flex-shrink-0"
              >
                Book Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
