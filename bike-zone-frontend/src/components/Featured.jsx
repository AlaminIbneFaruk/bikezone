import React from 'react';
import SectionTitle from './SectionTitle';

const featuredImages = [
  'bike1.png',
  'bike2.png',
  'bike3.png',
  'bike4.png',
  'bike5.png',
  'bike6.png',
];

const Featured = () => {
    return (
        <div className='container mx-auto p-6'>
            <SectionTitle title="Featured Products" subtitle="Check out our featured products below." />
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mt-8">
                {featuredImages.map((src, idx) => (
                    <div key={idx} className="rounded-lg overflow-hidden shadow-lg bg-white p-10">
                        <img src={src} alt={`Featured Bike ${idx + 1}`} className="w-full object-cover" />
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Featured;