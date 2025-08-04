import { Star } from 'lucide-react';
import React from 'react'

function TestimonialCard({ testimonial }) {
    const renderStars = (rating) => {
        return Array.from({ length: 5 }, (_, index) => (
            <Star
                key={index}
                className={`w-4 h-4 ${index < rating ? "text-purple-500 fill-purpletext-purple-500" : "text-gray-400"
                    }`}
            />
        ));
    }
    return (
        <div
            key={testimonial.id}
            className={`${testimonial.className} overflow-y-auto hover:scale-110 bg-gradient-to-br from-orange-400 to-red-500 p-6 cursor-default rounded-2xl max-w-sm border border-gray-800 h-full w-full`}
        >
            <div className="flex items-center gap-3 mb-4">
                <div className="flex items-center justify-center w-12 h-12 font-bold text-white rounded-full bg-gradient-to-r from-purple-500 to-orange-500">
                    {testimonial.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                </div>
                <div>
                    <h3 className="font-bold text-white">{testimonial.name}</h3>
                    <p className="text-sm text-gray-400">{testimonial.role}</p>
                </div>
            </div>

            <div className="flex gap-1 mb-4">
                {renderStars(testimonial.rating)}
            </div>

            <div className="mb-4">
                <svg
                    className="w-8 h-8 text-white"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                >
                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h4v10h-10z" />
                </svg>
            </div>

            <p className="text-sm leading-relaxed text-gray-300">
                {testimonial.text}
            </p>
        </div>
    )
}

export default TestimonialCard