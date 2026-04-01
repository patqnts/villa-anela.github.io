import { useState, useMemo } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

function generateCalendarDays(year, month) {
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const days = [];
  // Monday-start: shift so Mon=0
  for (let i = 0; i < (firstDay === 0 ? 6 : firstDay - 1); i++) {
    days.push(null);
  }
  for (let d = 1; d <= daysInMonth; d++) {
    days.push(d);
  }
  return days;
}

const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'];

// Simulated booked ranges (day numbers)
const bookedRanges = [
  { start: 5, end: 7 },
  { start: 14, end: 16 },
  { start: 22, end: 23 },
];

function isDayBooked(day) {
  return bookedRanges.some(r => day >= r.start && day <= r.end);
}

function toDateKey(year, month, day) {
  return `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

function formatDateDisplay(dateStr) {
  if (!dateStr) return '';
  const d = new Date(dateStr + 'T00:00:00');
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

function InteractiveCalendar({ checkIn, checkOut, onSelectDate, currentMonth, currentYear, onPrevMonth, onNextMonth }) {
  const today = new Date();
  const todayKey = toDateKey(today.getFullYear(), today.getMonth(), today.getDate());
  const days = generateCalendarDays(currentYear, currentMonth);

  const isSelecting = checkIn && !checkOut;

  return (
    <div className="select-none">
      {/* Month navigation */}
      <div className="flex items-center justify-between mb-5">
        <button
          onClick={onPrevMonth}
          className="p-2 hover:bg-primary-50 dark:hover:bg-primary-900/20 rounded-lg transition-colors text-gray-600 dark:text-gray-300"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <h3 className="font-serif text-lg font-semibold text-gray-900 dark:text-white">
          {monthNames[currentMonth]} {currentYear}
        </h3>
        <button
          onClick={onNextMonth}
          className="p-2 hover:bg-primary-50 dark:hover:bg-primary-900/20 rounded-lg transition-colors text-gray-600 dark:text-gray-300"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      {/* Day headers */}
      <div className="grid grid-cols-7 gap-1 mb-2">
        {['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'].map(day => (
          <div key={day} className="text-center text-xs font-semibold text-gray-400 dark:text-gray-500 py-2 uppercase tracking-wider">
            {day}
          </div>
        ))}
      </div>

      {/* Day cells */}
      <div className="grid grid-cols-7 gap-1">
        {days.map((day, i) => {
          if (!day) return <div key={`empty-${i}`} />;

          const dateKey = toDateKey(currentYear, currentMonth, day);
          const booked = isDayBooked(day);
          const isPast = dateKey < todayKey;
          const isToday = dateKey === todayKey;
          const isCheckIn = checkIn === dateKey;
          const isCheckOut = checkOut === dateKey;
          const isInRange = checkIn && checkOut && dateKey > checkIn && dateKey < checkOut;
          const disabled = booked || isPast;

          let cellClass = 'relative text-center py-2.5 text-sm rounded-lg transition-all duration-200 ';

          if (isCheckIn || isCheckOut) {
            cellClass += 'bg-primary-600 text-white font-bold shadow-md ring-2 ring-primary-400 ring-offset-1 dark:ring-offset-gray-800 ';
          } else if (isInRange) {
            cellClass += 'bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 font-medium ';
          } else if (disabled) {
            cellClass += 'text-gray-300 dark:text-gray-600 cursor-not-allowed ';
            if (booked) cellClass += 'bg-red-50 dark:bg-red-900/10 line-through ';
          } else {
            cellClass += 'text-gray-700 dark:text-gray-300 hover:bg-primary-100 dark:hover:bg-primary-900/30 cursor-pointer hover:font-medium ';
          }

          if (isToday && !isCheckIn && !isCheckOut) {
            cellClass += 'ring-2 ring-accent-400 ';
          }

          return (
            <button
              key={day}
              disabled={disabled}
              onClick={() => !disabled && onSelectDate(dateKey)}
              className={cellClass}
            >
              {day}
              {isCheckIn && (
                <span className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 text-[9px] font-sans font-medium text-primary-200 tracking-tight">IN</span>
              )}
              {isCheckOut && (
                <span className="absolute -bottom-0.5 left-1/2 -translate-x-1/2 text-[9px] font-sans font-medium text-primary-200 tracking-tight">OUT</span>
              )}
            </button>
          );
        })}
      </div>

      {/* Legend */}
      <div className="flex flex-wrap items-center gap-5 mt-5 text-xs text-gray-500 dark:text-gray-400">
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded bg-primary-600" />
          <span>Selected</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded bg-primary-100 dark:bg-primary-900/30 border border-primary-300" />
          <span>Your stay</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded bg-red-50 dark:bg-red-900/20 border border-red-200" />
          <span>Booked</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-3 h-3 rounded ring-2 ring-accent-400" />
          <span>Today</span>
        </div>
      </div>

      {isSelecting && (
        <p className="mt-4 text-sm text-primary-600 dark:text-primary-400 font-medium animate-pulse">
          Now select your check-out date
        </p>
      )}
    </div>
  );
}

function NightsCalculator({ checkIn, checkOut }) {
  if (!checkIn || !checkOut) return null;
  const start = new Date(checkIn + 'T00:00:00');
  const end = new Date(checkOut + 'T00:00:00');
  const nights = Math.round((end - start) / (1000 * 60 * 60 * 24));
  if (nights <= 0) return null;

  return (
    <div className="bg-primary-50 dark:bg-primary-900/20 rounded-xl p-4 border border-primary-200 dark:border-primary-800">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-600 dark:text-gray-400">Your stay</p>
          <p className="font-serif font-semibold text-gray-900 dark:text-white text-lg">
            {nights} night{nights !== 1 ? 's' : ''}
          </p>
        </div>
        <div className="text-right">
          <p className="text-xs text-gray-500 dark:text-gray-400">
            {formatDateDisplay(checkIn)} — {formatDateDisplay(checkOut)}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function Booking() {
  const today = new Date();
  const [currentMonth, setCurrentMonth] = useState(today.getMonth());
  const [currentYear, setCurrentYear] = useState(today.getFullYear());

  const [formData, setFormData] = useState({
    name: '', email: '', checkIn: '', checkOut: '', guests: '2', message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [ref, isVisible] = useScrollAnimation();

  const prevMonth = () => {
    if (currentMonth === 0) { setCurrentMonth(11); setCurrentYear(y => y - 1); }
    else setCurrentMonth(m => m - 1);
  };
  const nextMonth = () => {
    if (currentMonth === 11) { setCurrentMonth(0); setCurrentYear(y => y + 1); }
    else setCurrentMonth(m => m + 1);
  };

  const handleDateSelect = (dateKey) => {
    if (!formData.checkIn || formData.checkOut) {
      // Start fresh selection
      setFormData(prev => ({ ...prev, checkIn: dateKey, checkOut: '' }));
    } else {
      // Selecting check-out
      if (dateKey <= formData.checkIn) {
        // If they click before check-in, reset to this date as check-in
        setFormData(prev => ({ ...prev, checkIn: dateKey, checkOut: '' }));
      } else {
        setFormData(prev => ({ ...prev, checkOut: dateKey }));
      }
    }
  };

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  const clearDates = () => {
    setFormData(prev => ({ ...prev, checkIn: '', checkOut: '' }));
  };

  const inputClass = "w-full px-4 py-3 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all";

  return (
    <main className="pt-24">
      {/* Hero Banner */}
      <section className="relative h-[40vh] min-h-[300px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img src="/images/558947345.jpg" alt="" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-primary-900/70 to-primary-800/80" />
        </div>
        <div className="relative z-10 text-center text-white px-4">
          <p className="text-sm uppercase tracking-[0.25em] text-primary-200 mb-3 font-medium">Puerto Princesa, Palawan</p>
          <h1 className="text-4xl md:text-6xl font-serif font-semibold mb-4">Book Your Stay</h1>
          <p className="text-lg text-primary-100 max-w-xl mx-auto">
            Select your dates on the calendar below, fill in your details, and you're all set
          </p>
        </div>
      </section>

      <section className="section-padding bg-white dark:bg-gray-950">
        <div className="container-main">
          {/* Step indicator */}
          <div className="flex items-center justify-center gap-3 mb-12">
            <div className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-colors ${formData.checkIn ? 'bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300' : 'bg-gray-100 dark:bg-gray-800 text-gray-500'}`}>
              <span className="w-6 h-6 rounded-full bg-primary-600 text-white text-xs flex items-center justify-center font-bold">1</span>
              Pick dates
            </div>
            <div className="w-8 h-px bg-gray-300 dark:bg-gray-700" />
            <div className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-colors ${formData.checkIn && formData.checkOut ? 'bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300' : 'bg-gray-100 dark:bg-gray-800 text-gray-500'}`}>
              <span className={`w-6 h-6 rounded-full text-xs flex items-center justify-center font-bold ${formData.checkIn && formData.checkOut ? 'bg-primary-600 text-white' : 'bg-gray-300 dark:bg-gray-600 text-gray-600 dark:text-gray-300'}`}>2</span>
              Your details
            </div>
            <div className="w-8 h-px bg-gray-300 dark:bg-gray-700" />
            <div className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium bg-gray-100 dark:bg-gray-800 text-gray-500">
              <span className="w-6 h-6 rounded-full bg-gray-300 dark:bg-gray-600 text-gray-600 dark:text-gray-300 text-xs flex items-center justify-center font-bold">3</span>
              Confirm
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
            {/* Calendar - takes 3 columns */}
            <div className="lg:col-span-3">
              <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 md:p-8 shadow-sm border border-gray-100 dark:border-gray-800">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-serif font-semibold text-gray-900 dark:text-white">
                    Select Your Dates
                  </h2>
                  {(formData.checkIn || formData.checkOut) && (
                    <button
                      onClick={clearDates}
                      className="text-sm text-primary-600 dark:text-primary-400 hover:underline font-medium"
                    >
                      Clear dates
                    </button>
                  )}
                </div>

                {/* Date display chips */}
                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className={`rounded-xl p-4 border-2 transition-all ${!formData.checkIn && !formData.checkOut ? 'border-primary-500 bg-primary-50/50 dark:bg-primary-900/10' : formData.checkIn ? 'border-primary-500 bg-primary-50/50 dark:bg-primary-900/10' : 'border-gray-200 dark:border-gray-700'}`}>
                    <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider font-medium mb-1">Check-in</p>
                    <p className="font-semibold text-gray-900 dark:text-white">
                      {formData.checkIn ? formatDateDisplay(formData.checkIn) : 'Select date'}
                    </p>
                  </div>
                  <div className={`rounded-xl p-4 border-2 transition-all ${formData.checkIn && !formData.checkOut ? 'border-primary-500 bg-primary-50/50 dark:bg-primary-900/10' : formData.checkOut ? 'border-primary-500 bg-primary-50/50 dark:bg-primary-900/10' : 'border-gray-200 dark:border-gray-700'}`}>
                    <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider font-medium mb-1">Check-out</p>
                    <p className="font-semibold text-gray-900 dark:text-white">
                      {formData.checkOut ? formatDateDisplay(formData.checkOut) : 'Select date'}
                    </p>
                  </div>
                </div>

                <InteractiveCalendar
                  checkIn={formData.checkIn}
                  checkOut={formData.checkOut}
                  onSelectDate={handleDateSelect}
                  currentMonth={currentMonth}
                  currentYear={currentYear}
                  onPrevMonth={prevMonth}
                  onNextMonth={nextMonth}
                />

                <div className="mt-6">
                  <NightsCalculator checkIn={formData.checkIn} checkOut={formData.checkOut} />
                </div>
              </div>

              {/* Booking Info */}
              <div className="mt-6 bg-gray-50 dark:bg-gray-900 rounded-2xl p-6 border border-gray-100 dark:border-gray-800">
                <h3 className="font-serif font-semibold text-gray-900 dark:text-white mb-4">Good to Know</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    'Minimum stay: 2 nights',
                    'Check-in: 2:00 PM / Check-out: 12:00 PM',
                    'Free cancellation up to 7 days before',
                    '30% deposit required at booking',
                    'Airport transfer available on request',
                    'Island hopping tours can be arranged',
                  ].map(info => (
                    <div key={info} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-400">
                      <svg className="w-4 h-4 text-primary-500 mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {info}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Booking Form - takes 2 columns */}
            <div
              ref={ref}
              className={`lg:col-span-2 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
            >
              <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 md:p-8 shadow-sm border border-gray-100 dark:border-gray-800 lg:sticky lg:top-24">
                <h2 className="text-xl font-serif font-semibold text-gray-900 dark:text-white mb-6">
                  Guest Details
                </h2>

                {submitted ? (
                  <div className="bg-primary-50 dark:bg-primary-900/20 border border-primary-200 dark:border-primary-800 rounded-xl p-8 text-center">
                    <div className="w-16 h-16 bg-primary-100 dark:bg-primary-800/50 rounded-full flex items-center justify-center mx-auto mb-4">
                      <svg className="w-8 h-8 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <h3 className="text-xl font-serif font-semibold text-gray-900 dark:text-white mb-2">
                      Request Sent!
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 text-sm">
                      Thank you, {formData.name}! We'll confirm your booking for{' '}
                      {formatDateDisplay(formData.checkIn)} — {formatDateDisplay(formData.checkOut)} within 24 hours.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Full Name</label>
                      <input type="text" name="name" required value={formData.name} onChange={handleChange} className={inputClass} placeholder="Juan Dela Cruz" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Email Address</label>
                      <input type="email" name="email" required value={formData.email} onChange={handleChange} className={inputClass} placeholder="juan@example.com" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Number of Guests</label>
                      <select name="guests" value={formData.guests} onChange={handleChange} className={inputClass}>
                        {[1,2,3,4,5,6,7,8].map(n => (
                          <option key={n} value={n}>{n} {n === 1 ? 'Guest' : 'Guests'}</option>
                        ))}
                      </select>
                    </div>

                    {/* Selected dates summary in form */}
                    <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4">
                      <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider font-medium mb-2">Selected dates</p>
                      {formData.checkIn && formData.checkOut ? (
                        <p className="text-sm font-medium text-gray-900 dark:text-white">
                          {formatDateDisplay(formData.checkIn)} — {formatDateDisplay(formData.checkOut)}
                        </p>
                      ) : (
                        <p className="text-sm text-gray-400 dark:text-gray-500 italic">
                          {formData.checkIn ? 'Select check-out date on calendar' : 'Select dates on the calendar'}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Special Requests</label>
                      <textarea
                        name="message" rows={3} value={formData.message} onChange={handleChange} className={`${inputClass} resize-none`}
                        placeholder="Airport pickup, dietary needs, activities..."
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={!formData.checkIn || !formData.checkOut}
                      className={`w-full text-center py-4 rounded-lg font-medium text-white transition-all duration-300 ${
                        formData.checkIn && formData.checkOut
                          ? 'bg-accent-500 hover:bg-accent-600 hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0'
                          : 'bg-gray-300 dark:bg-gray-700 cursor-not-allowed'
                      }`}
                    >
                      {formData.checkIn && formData.checkOut ? 'Submit Booking Request' : 'Select dates to continue'}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
