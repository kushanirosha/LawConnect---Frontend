import React, { useState, useEffect } from 'react';
import { Search, Filter, MapPin, Star, Clock, DollarSign } from 'lucide-react';
import LawyerCard from '../components/LawyerCard';
import baseURL from '../config/env';

interface Lawyer {
  id: string;
  name: string;
  specialization: string;
  location: string;
  experience: string;
  fees: string;
  image: string;
  bio: string;
  availability?: string;
  rating?: number;
  reviews?: number;
}

interface BookingFormData {
  clientName: string;
  clientEmail: string;
  clientContact: string;
  consultationNeed: string;
  message: string;
}

interface LawyerSearchProps {
  onBookConsultation: (lawyer: Lawyer) => void;
}

const LawyerSearch: React.FC<LawyerSearchProps> = ({ onBookConsultation }) => {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [selectedSpecialization, setSelectedSpecialization] = useState<string>('');
  const [selectedLocation, setSelectedLocation] = useState<string>('');
  const [sortBy, setSortBy] = useState<string>('rating');
  const [showFilters, setShowFilters] = useState<boolean>(false);
  const [lawyers, setLawyers] = useState<Lawyer[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [showBookingModal, setShowBookingModal] = useState<boolean>(false);
  const [selectedLawyer, setSelectedLawyer] = useState<Lawyer | null>(null);
  const [bookingFormData, setBookingFormData] = useState<BookingFormData>({
    clientName: '',
    clientEmail: '',
    clientContact: '',
    consultationNeed: '',
    message: '',
  });
  const [bookingError, setBookingError] = useState<string | null>(null);
  const [bookingLoading, setBookingLoading] = useState<boolean>(false);

  const specializations: string[] = [
    'Corporate Law',
    'Criminal Law',
    'Family Law',
    'Real Estate Law',
    'Immigration Law',
    'Personal Injury',
  ];

  const locations: string[] = [
    'Ampara',
    'Anuradhapura',
    'Badulla',
    'Batticaloa',
    'Colombo',
    'Galle',
    'Gampaha',
    'Hambantota',
    'Jaffna',
    'Kalutara',
    'Kandy',
    'Kegalle',
    'Kilinochchi',
    'Kurunegala',
    'Mannar',
    'Matale',
    'Matara',
    'Monaragala',
    'Mullaitivu',
    'Nuwara Eliya',
    'Polonnaruwa',
    'Puttalam',
    'Ratnapura',
    'Trincomalee',
  ];

  useEffect(() => {
    const fetchLawyers = async () => {
      try {
        setLoading(true);
        const response = await fetch(`${baseURL}/api/lawyers`);
        if (!response.ok) {
          throw new Error('Failed to fetch lawyers');
        }
        const data: Lawyer[] = await response.json();
        setLawyers(data);
        setLoading(false);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
        setLoading(false);
      }
    };
    fetchLawyers();
  }, []);

  const filteredLawyers: Lawyer[] = lawyers
    .filter((lawyer: Lawyer) => {
      const matchesSearch: boolean =
        lawyer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        lawyer.specialization.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesSpecialization: boolean = !selectedSpecialization || lawyer.specialization === selectedSpecialization;
      const matchesLocation: boolean = !selectedLocation || lawyer.location === selectedLocation;

      return matchesSearch && matchesSpecialization && matchesLocation;
    })
    .sort((a: Lawyer, b: Lawyer) => {
      switch (sortBy) {
        case 'experience':
          return parseInt(b.experience) - parseInt(a.experience);
        case 'fees':
          return parseInt(a.fees.replace(/[^0-9]/g, '')) - parseInt(b.fees.replace(/[^0-9]/g, ''));
        default:
          return (b.rating || 0) - (a.rating || 0); // Default sort by rating
      }
    });

  const handleBookingClick = (lawyer: Lawyer) => {
    setSelectedLawyer(lawyer);
    setShowBookingModal(true);
    setBookingFormData({
      clientName: '',
      clientEmail: '',
      clientContact: '',
      consultationNeed: lawyer.specialization, // Pre-fill with lawyer's specialization
      message: '',
    });
    onBookConsultation(lawyer); // Call the prop function if needed
  };

  const handleBookingSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setBookingError(null);
    setBookingLoading(true);

    try {
      const response = await fetch(`${baseURL}/api/bookings`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          lawyerId: selectedLawyer?.id,
          ...bookingFormData,
        }),
      });

      const contentType = response.headers.get('content-type');
      if (!contentType || !contentType.includes('application/json')) {
        const text = await response.text();
        console.log('Non-JSON response:', text.slice(0, 200));
        throw new Error('Server returned non-JSON response');
      }

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || `Failed to book consultation (Status: ${response.status})`);
      }

      alert('Consultation booked successfully');
      setShowBookingModal(false);
      setBookingFormData({
        clientName: '',
        clientEmail: '',
        clientContact: '',
        consultationNeed: '',
        message: '',
      });
    } catch (err) {
      console.error('Booking error:', err);
      setBookingError(err instanceof Error ? err.message : 'An error occurred during booking');
    } finally {
      setBookingLoading(false);
    }
  };

  const handleBookingInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setBookingFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const closeModal = () => {
    setShowBookingModal(false);
    setBookingError(null);
    setSelectedLawyer(null);
  };

  if (loading) {
    return <div className="text-center py-12">Loading...</div>;
  }

  if (error) {
    return <div className="text-center py-12 text-red-500">Error: {error}</div>;
  }

  return (
    <div>
      {/* Search and Filters */}
      <section className="bg-gradient-to-br from-blue-900 via-blue-600 to-blue-900 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
              Connect with Top-Rated
              <span className="block text-blue-200">Legal Professionals</span>
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto leading-relaxed">
              Find experienced lawyers in your area. Get expert legal advice and representation
              tailored to your specific needs.
            </p>
          </div>
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex flex-col lg:flex-row gap-4 mb-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
                <input
                  type="text"
                  placeholder="Search by lawyer name or specialization..."
                  value={searchTerm}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center space-x-2 px-4 py-2 border border-gray-300 bg-blue-600 text-white rounded-lg hover:bg-blue-800 transition-colors"
              >
                <Filter className="h-5 w-5" />
                <span>Filters</span>
              </button>
            </div>
            {showFilters && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4 border-t">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Specialization
                  </label>
                  <select
                    value={selectedSpecialization}
                    onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setSelectedSpecialization(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">All Specializations</option>
                    {specializations.map((spec: string) => (
                      <option key={spec} value={spec}>
                        {spec}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Location
                  </label>
                  <select
                    value={selectedLocation}
                    onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setSelectedLocation(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">All Locations</option>
                    {locations.map((location: string) => (
                      <option key={location} value={location}>
                        {location}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Sort By
                  </label>
                  <select
                    value={sortBy}
                    onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setSortBy(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="experience">Most Experienced</option>
                    <option value="fees">Lowest Fees</option>
                  </select>
                </div>
              </div>
            )}
          </div>
        </div>
        <div className="text-center text-white">
          <p className="text-sm">
            Over <span className="font-semibold text-red-500">10,000+</span> verified lawyers •
            <span className="font-semibold text-red-500"> 98%</span> client satisfaction rate
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <p className="text-gray-600">
            Showing {filteredLawyers.length} lawyer{filteredLawyers.length !== 1 ? 's' : ''}
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredLawyers.map((lawyer: Lawyer) => (
            <LawyerCard
              key={lawyer.id}
              lawyer={lawyer}
              onBook={() => handleBookingClick(lawyer)}
            />
          ))}
        </div>
        {filteredLawyers.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No lawyers found matching your criteria.</p>
            <p className="text-gray-400 mt-2">Try adjusting your filters or search terms.</p>
          </div>
        )}
      </div>

      {/* Booking Modal */}
      {showBookingModal && selectedLawyer && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-lg p-6 max-w-md w-full">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              Book Consultation with {selectedLawyer.name}
            </h2>
            {bookingError && (
              <div className="text-red-500 text-center mb-4">{bookingError}</div>
            )}
            <form onSubmit={handleBookingSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Your Name
                </label>
                <input
                  type="text"
                  name="clientName"
                  value={bookingFormData.clientName}
                  onChange={handleBookingInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter your full name"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  name="clientEmail"
                  value={bookingFormData.clientEmail}
                  onChange={handleBookingInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter your email"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Contact Number
                </label>
                <input
                  type="tel"
                  name="clientContact"
                  value={bookingFormData.clientContact}
                  onChange={handleBookingInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Enter your contact number"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Consultation Need
                </label>
                <select
                  name="consultationNeed"
                  value={bookingFormData.consultationNeed}
                  onChange={handleBookingInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                >
                  <option value="">Select consultation need</option>
                  {specializations.map((spec: string) => (
                    <option key={spec} value={spec}>
                      {spec}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Message
                </label>
                <textarea
                  name="message"
                  value={bookingFormData.message}
                  onChange={handleBookingInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Describe your consultation needs"
                  rows={4}
                />
              </div>
              <div className="flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={closeModal}
                  className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-blue-300"
                  disabled={bookingLoading}
                >
                  {bookingLoading ? 'Booking...' : 'Book'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default LawyerSearch;