import React from 'react';
import SectionTitle from './SectionTitle';

const newsItems = [
    {
        title: "New Mountain Bikes Released",
        date: "August 1, 2025",
        description: "Check out our latest collection of mountain bikes with advanced features and stylish designs.",
        image: "/news1.jpg"
    },
    {
        title: "Bike Zone Community Ride",
        date: "July 25, 2025",
        description: "Join our upcoming community ride event and connect with fellow cycling enthusiasts.",
        image: "/news2.jpg"
    },
    {
        title: "Summer Sale: Up to 30% Off",
        date: "July 15, 2025",
        description: "Enjoy amazing discounts on bikes and accessories during our summer sale!",
        image: "/news3.jpg"
    }
];

const Latest = () => {
    return (
        <div className='h-full p-10'>
            <SectionTitle title="Latest News" subtitle="Check out our latest news" />
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6'>
                {newsItems.map((item, idx) => (
                    <div key={idx} className="bg-white rounded-lg shadow-lg overflow-hidden">
                        <img src={item.image} alt={item.title} className="w-full h-40 object-cover" />
                        <div className="p-5">
                            <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                            <p className="text-sm text-gray-500 mb-2">{item.date}</p>
                            <p className="text-gray-700">{item.description}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Latest;