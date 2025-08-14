import React, { useState } from 'react';
import { X, Calendar, Clock, DollarSign, User } from 'lucide-react';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  lawyer: any;
  onConfirmBooking: (booking: any) => void;
}

export default function BookingModal({ isOpen, onClose, lawyer, onConfirmBooking }: BookingModalProps) {
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [consultationType, setConsultationType] = useState('video');
  const [description, setDescription] = useState('');

  if (!isOpen || !lawyer) return null;

  const timeSlots = [
    '09:00 AM', '10:00 AM', '11:00 AM', '02:00 PM', '03:00 PM', '04:00 PM'
  ];

  const handleBooking = () => {
    const booking = {
      id: Math.random().toString(36).substr(2, 9),
      lawyerId: lawyer.id,
      lawyerName: lawyer.name,
      date: selectedDate,
      time: selectedTime,
      type: consultationType,
      description,
      status: 'confirmed',
      fees: lawyer.fees
    };

    onConfirmBooking(booking);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl max-w-lg w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-gray-800">Book Consultation</h2>
            <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
              <X className="h-6 w-6" />
            </button>
          </div>

          {/* Lawyer Info */}
          <div className="flex items-center space-x-4 mb-6 p-4 bg-gray-50 rounded-lg">
            <img
              src={lawyer.image}
              alt={lawyer.name}
              className="w-12 h-12 rounded-full object-cover"
            />
            <div>
              <h3 className="font-semibold text-gray-800">{lawyer.name}</h3>
              <p className="text-blue-600 text-sm">{lawyer.specialization}</p>
              <p className="text-gray-600 text-sm flex items-center">
                <DollarSign className="h-3 w-3 mr-1" />
                {lawyer.fees}
              </p>
            </div>
          </div>

          <form onSubmit={(e) => { e.preventDefault(); handleBooking(); }} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                <Calendar className="h-4 w-4 inline mr-1" />
                Select Date
              </label>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                min={new Date().toISOString().split('T')[0]}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                <Clock className="h-4 w-4 inline mr-1" />
                Select Time
              </label>
              <div className="grid grid-cols-2 gap-2">
                {timeSlots.map(time => (
                  <button
                    key={time}
                    type="button"
                    onClick={() => setSelectedTime(time)}
                    className={`p-2 text-sm rounded-lg border transition-colors ${
                      selectedTime === time
                        ? 'bg-blue-600 text-white border-blue-600'
                        : 'border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    {time}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Consultation Type
              </label>
              <div className="space-y-2">
                <label className="flex items-center">
                  <input
                    type="radio"
                    value="video"
                    checked={consultationType === 'video'}
                    onChange={(e) => setConsultationType(e.target.value)}
                    className="mr-2"
                  />
                  <span className="text-sm">Video Call</span>
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    value="phone"
                    checked={consultationType === 'phone'}
                    onChange={(e) => setConsultationType(e.target.value)}
                    className="mr-2"
                  />
                  <span className="text-sm">Phone Call</span>
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    value="in-person"
                    checked={consultationType === 'in-person'}
                    onChange={(e) => setConsultationType(e.target.value)}
                    className="mr-2"
                  />
                  <span className="text-sm">In-Person</span>
                </label>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Brief Description (Optional)
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Briefly describe your legal matter..."
              />
            </div>

            <div className="bg-blue-50 p-4 rounded-lg">
              <h4 className="font-medium text-gray-800 mb-2">Booking Summary</h4>
              <div className="text-sm text-gray-600 space-y-1">
                <p><strong>Date:</strong> {selectedDate || 'Not selected'}</p>
                <p><strong>Time:</strong> {selectedTime || 'Not selected'}</p>
                <p><strong>Type:</strong> {consultationType}</p>
                <p><strong>Fee:</strong> {lawyer.fees}</p>
              </div>
            </div>

            <button
              type="submit"
              disabled={!selectedDate || !selectedTime}
              className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors font-medium"
            >
              Confirm Booking
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}