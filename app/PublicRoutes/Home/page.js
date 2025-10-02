"use client"

import { useState, useEffect } from 'react';
import Image from 'next/image';

// --- Enhanced SVG Icons ---
const LocationMarkerIcon = () => (
    <svg className="h-7 w-7 text-white drop-shadow-lg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
);

const PhoneIcon = () => (
    <svg className="h-7 w-7 text-white drop-shadow-lg" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
    </svg>
);

const ScissorsIcon = () => (
    <svg className="h-8 w-8 text-yellow-400 drop-shadow-lg" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M9.64 7.64c.23-.5.36-1.05.36-1.64 0-2.21-1.79-4-4-4S2 3.79 2 6s1.79 4 4 4c.59 0 1.14-.13 1.64-.36L10 12l-2.36 2.36C7.14 14.13 6.59 14 6 14c-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4c0-.59-.13-1.14-.36-1.64L12 14l7 7h3v-1L9.64 7.64zM6 8c-1.1 0-2-.89-2-2s.89-2 2-2 2 .89 2 2-.89 2-2 2zm0 12c-1.1 0-2-.89-2-2s.89-2 2-2 2 .89 2 2-.89 2-2 2zm6-7.5c-.28 0-.5-.22-.5-.5s.22-.5.5-.5.5.22.5.5-.22.5-.5.5zM19 3l-6 6 2 2 7-7V3z"/>
    </svg>
);

// --- Professional Barber Slider Data ---
const sliderData = [
    { 
        // Professional barber cutting hair - Unsplash image
        src: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80', 
        text1: 'WE WILL KEEP YOU AN',
        text2: 'AWESOME LOOK',
        location: '273016 UTTAR PRADESH INDIA',
        phone: '9336170698',
        alt: 'Professional barber giving stylish haircut'
    },
    { 
        // Modern barbershop interior - Unsplash image
        src: 'https://images.unsplash.com/photo-1585747860715-2ba37e788b70?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80',
        text1: 'LUXURY HAIRCUT AT', 
        text2: 'AFFORDABLE PRICE',
        location: '273016 UTTAR PRADESH INDIA',
        phone: '9761634502',
        alt: 'Modern barbershop with professional setup'
    },
    { 
        // Barber with tools and styling - Unsplash image
        src: 'https://images.unsplash.com/photo-1622287162716-f311baa1a2b8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80',
        text1: 'PROFESSIONAL STYLING',
        text2: 'EXPERT BARBERS',
        location: '273016 UTTAR PRADESH INDIA',
        phone: '9761634502',
        alt: 'Professional barber with styling tools'
    },
];

// --- Slide Indicator Component ---
const SlideIndicators = ({ total, current, onClick }) => (
    <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3 z-30">
        {[...Array(total)].map((_, index) => (
            <button
                key={index}
                onClick={() => onClick(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === current 
                        ? 'bg-yellow-400 scale-110 shadow-lg' 
                        : 'bg-white/50 hover:bg-white/75'
                }`}
                aria-label={`Go to slide ${index + 1}`}
            />
        ))}
    </div>
);

export default function ImageSlider() {
    const [currentImage, setCurrentImage] = useState(0);
    const [isVisible, setIsVisible] = useState(true);

    useEffect(() => {
        const interval = setInterval(() => {
            setIsVisible(false);
            setTimeout(() => {
                setCurrentImage((prevImage) => (prevImage + 1) % sliderData.length);
                setIsVisible(true);
            }, 500);
        }, 5000); // Changed to 5 seconds for better viewing

        return () => clearInterval(interval);
    }, []);

    const handleSlideChange = (index) => {
        if (index !== currentImage) {
            setIsVisible(false);
            setTimeout(() => {
                setCurrentImage(index);
                setIsVisible(true);
            }, 300);
        }
    };

    return (
        <div className="relative w-full h-[75vh] md:h-[90vh] overflow-hidden group">
            {sliderData.map((slide, index) => (
                <div
                    key={index}
                    className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
                        index === currentImage ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
                    }`}
                >
                    {/* Enhanced Background Image */}
                    <Image
                        src={slide.src}
                        alt={slide.alt}
                        layout="fill"
                        objectFit="cover"
                        className="z-0 transition-transform duration-1000 ease-in-out group-hover:scale-105"
                        priority={index === 0}
                        quality={90}
                    />
                    
                    {/* Enhanced Gradient Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/60 to-black/40 z-10" />
                    
                    {/* Animated Decorative Elements */}
                    <div className="absolute top-10 left-10 z-15 opacity-20">
                        <ScissorsIcon />
                    </div>
                    <div className="absolute bottom-20 right-10 z-15 opacity-10 rotate-45">
                        <ScissorsIcon />
                    </div>

                    {/* Enhanced Text Content */}
                    <div className={`relative z-20 h-full flex flex-col justify-center items-center text-center text-white p-6 transition-all duration-700 ${
                        isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
                    }`}>
                        {/* Main Heading with Enhanced Styling */}
                        <div className="mb-8">
                            <h1 className="text-4xl md:text-6xl lg:text-8xl font-black tracking-tight leading-none mb-3 text-shadow-xl">
                                <span className="bg-gradient-to-r from-white via-yellow-200 to-white bg-clip-text text-transparent">
                                    {slide.text1}
                                </span>
                            </h1>
                            <h1 className="text-4xl md:text-6xl lg:text-8xl font-black tracking-tight leading-none text-shadow-xl">
                                <span className="bg-gradient-to-r from-yellow-400 via-yellow-200 to-yellow-400 bg-clip-text text-transparent">
                                    {slide.text2}
                                </span>
                            </h1>
                            
                            {/* Decorative Line */}
                            <div className="w-32 h-1 bg-gradient-to-r from-transparent via-yellow-400 to-transparent mx-auto mt-6 rounded-full"></div>
                        </div>
                        
                        {/* Enhanced Contact Information */}
                        <div className="flex flex-col lg:flex-row items-center gap-6 lg:gap-12 text-xl font-medium">
                            <div className="flex items-center gap-4 bg-black/30 px-6 py-4 rounded-full backdrop-blur-sm border border-white/20 hover:bg-black/40 transition-all duration-300">
                                <LocationMarkerIcon />
                                <span className="font-semibold tracking-wide">{slide.location}</span>
                            </div>
                            <div className="flex items-center gap-4 bg-black/30 px-6 py-4 rounded-full backdrop-blur-sm border border-white/20 hover:bg-black/40 transition-all duration-300">
                                <PhoneIcon />
                                <span className="font-semibold tracking-wide">{slide.phone}</span>
                            </div>
                        </div>
                        
                        {/* Call to Action Button */}
                        <div className="mt-12">
                            <button className="bg-gradient-to-r from-yellow-500 to-yellow-600 hover:from-yellow-400 hover:to-yellow-500 text-black font-bold py-4 px-8 rounded-full text-lg transition-all duration-300 transform hover:scale-105 shadow-xl hover:shadow-2xl">
                                BOOK APPOINTMENT
                            </button>
                        </div>
                    </div>
                </div>
            ))}
            
            {/* Enhanced Slide Indicators */}
            <SlideIndicators 
                total={sliderData.length} 
                current={currentImage} 
                onClick={handleSlideChange}
            />
            
            {/* Navigation Arrows */}
            <button 
                onClick={() => handleSlideChange((currentImage - 1 + sliderData.length) % sliderData.length)}
                className="absolute left-6 top-1/2 transform -translate-y-1/2 z-30 bg-black/30 hover:bg-black/50 p-3 rounded-full backdrop-blur-sm border border-white/20 transition-all duration-300"
                aria-label="Previous slide"
            >
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
            </button>
            <button 
                onClick={() => handleSlideChange((currentImage + 1) % sliderData.length)}
                className="absolute right-6 top-1/2 transform -translate-y-1/2 z-30 bg-black/30 hover:bg-black/50 p-3 rounded-full backdrop-blur-sm border border-white/20 transition-all duration-300"
                aria-label="Next slide"
            >
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
            </button>
        </div>
    );
}
