import React from 'react';
import { MapPin, Clock, DollarSign, Calendar } from 'lucide-react';

interface LawyerCardProps {
  lawyer: {
    id: string;
    name: string;
    specialization: string;
    location: string;
    experience: string;
    fees: string;
    rating: number;
    reviews: number;
    image: string;
    bio: string;
    availability: string;
  };
  onBook: () => void;
}

export default function LawyerCard({ lawyer, onBook }: LawyerCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden">
      <div className="p-6">
        <div className="flex items-start space-x-4">
          <img
            src={lawyer.image}
            alt={lawyer.name}
            className="w-16 h-16 rounded-full object-cover"
          />
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-gray-800">{lawyer.name}</h3>
            <p className="text-blue-600 font-medium">{lawyer.specialization}</p>
          </div>
        </div>

        <p className="text-gray-600 text-sm mt-4 line-clamp-3">{lawyer.bio}</p>

        <div className="mt-4 space-y-2">
          <div className="flex items-center text-sm text-gray-600">
            <MapPin className="h-4 w-4 mr-2" />
            {lawyer.location}
          </div>
          <div className="flex items-center text-sm text-gray-600">
            <Clock className="h-4 w-4 mr-2" />
            {lawyer.experience} experience
          </div>
          <div className="flex items-center text-sm text-gray-600">
            <DollarSign className="h-4 w-4 mr-2" />
            {lawyer.fees}
          </div>
        </div>

        <div className="mt-6 flex space-x-3">
          <button
            onClick={onBook}
            className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2"
          >
            <Calendar className="h-4 w-4" />
            <span>Book Consultation</span>
          </button>
        </div>
      </div>
    </div>
  );
}