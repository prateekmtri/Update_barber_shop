import React from 'react'

const page = () => {
  const workingHours = [
    { day: 'MONDAY', hours: '09 AM - 09 PM', isOpen: true },
    { day: 'TUESDAY', hours: '09 AM - 09 PM', isOpen: true },
    { day: 'WEDNESDAY', hours: '09 AM - 09 PM', isOpen: true },
    { day: 'THURSDAY', hours: '09 AM - 09 PM', isOpen: true },
    { day: 'FRIDAY', hours: '09 AM - 09 PM', isOpen: true },
    { day: 'SATURDAY', hours: '09 AM - 09 PM', isOpen: true },
    { day: 'SUNDAY', hours: '09 AM - 09 PM', isOpen: true }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className='flex-none lg:flex pb-40 pl-0 lg:pl-24 gap-0'>
        
        {/* Image Section with Enhanced Effects */}
        <div className='pb-20 lg:pb-0 group'>
          <div className="relative overflow-hidden rounded-lg shadow-2xl">
            <img 
              src='https://demo.htmlcodex.com/2315/hair-salon-html-template/img/open.jpg' 
              className='h-[450px] lg:h-[700px] w-[400px] lg:w-[670px] object-cover transition-all duration-700 ease-in-out group-hover:scale-110 group-hover:brightness-110' 
              alt="Professional Barber Shop"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500"></div>
          </div>
        </div>

        {/* Working Hours Section - Height auto kar diya hai */}
        <div className='bg-[#191c24] min-h-[700px] w-[400px] lg:w-[670px] relative overflow-visible shadow-2xl rounded-lg lg:rounded-l-none pb-8'>
          
          {/* Subtle Background Pattern */}
          <div className="absolute inset-0 opacity-5">
            <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent"></div>
            <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-radial from-white/5 to-transparent rounded-full transform translate-x-32 -translate-y-32"></div>
          </div>

          <div className='pl-12 lg:pl-12 pt-16 lg:pt-20 relative z-10'>
            {/* Enhanced Badge */}
            <div className='inline-block mb-6'>
              <h1 className='bg-black h-12 px-6 py-2 text-red-700 font-bold text-sm tracking-wider rounded-md shadow-lg border-l-4 border-red-700 flex items-center transition-all duration-300 hover:shadow-red-700/20 hover:shadow-xl'>
                <span className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></span>
                WORKING HOURS
              </h1>
            </div>
            
            {/* Enhanced Heading with Animation */}
            <div className="space-y-2 mb-8">
              <h1 className='text-2xl lg:text-4xl font-bold tracking-tight text-white leading-tight transform transition-all duration-500 hover:text-gray-100'>
                Professional Barbers Are
              </h1>
              <h1 className='text-2xl lg:text-4xl font-bold tracking-tight text-white leading-tight transform transition-all duration-500 hover:text-gray-100'>
                Waiting For You
              </h1>
              <div className="w-20 h-1 bg-gradient-to-r from-red-700 to-red-500 rounded-full mt-4 transition-all duration-500 hover:w-32"></div>
            </div>
          </div>

          {/* Enhanced Schedule List - Proper spacing ke saath */}
          <div className='px-8 lg:px-12 space-y-2 relative z-10'>
            {workingHours.map((schedule, index) => (
              <div 
                key={schedule.day}
                className={`
                  py-3 px-4 flex justify-between items-center rounded-lg transition-all duration-300 
                  hover:bg-white/5 hover:backdrop-blur-sm hover:shadow-lg
                  transform hover:-translate-y-1 hover:scale-[1.02]
                  border-l-2 border-transparent hover:border-green-500/30
                `}
                style={{
                  animationDelay: `${index * 100}ms`
                }}
              >
                <h1 className='text-base lg:text-lg font-bold tracking-wider text-white transition-colors duration-300'>
                  {schedule.day}
                </h1>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <h1 className='text-base lg:text-lg font-semibold tracking-tight text-white hover:text-gray-200 transition-all duration-300'>
                    {schedule.hours}
                  </h1>
                </div>
              </div>
            ))}
          </div>

          {/* Enhanced Footer Element with "Always Open" indicator */}
          <div className="mt-8 mx-8 lg:mx-12">
            <div className="bg-gradient-to-r from-green-500/10 to-transparent h-0.5 rounded-full mb-4"></div>
            <div className="flex items-center justify-center">
              <span className="text-green-500 text-sm font-semibold tracking-wider flex items-center">
                <span className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></span>
                OPEN 7 DAYS A WEEK
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Custom Styles for Additional Effects */}
      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .bg-gradient-radial {
          background: radial-gradient(circle, var(--tw-gradient-stops));
        }
      `}</style>
    </div>
  )
}

export default page
