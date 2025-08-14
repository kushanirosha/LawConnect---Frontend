import { Search, Shield, Clock } from 'lucide-react';
import Testimonials from '../components/Testimonial';
import { useNavigate } from 'react-router-dom';

export default function Home() {

    const navigate = useNavigate();

    const onFindLawyersClick = () => {
        navigate('/findlawyers');
    };
    
    return (
        <>
            <div className="bg-white h-screen">
                <div className="bg-gradient-to-br from-blue-50 to-indigo-100 h-5/6 pt-16 sm:pt-20 lg:pt-28 pb-10 sm:pb-12 lg:pb-16">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        {/* Hero Section */}
                        <div className="text-center">
                            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 mb-4 sm:mb-6">
                                Connect with Expert
                                <span className="text-blue-600 block">Legal Professionals</span>
                            </h1>
                            <p className="text-base sm:text-lg md:text-xl text-gray-600 mb-6 sm:mb-8 max-w-3xl mx-auto">
                                Find qualified lawyers, book consultations, and get the legal help you need.
                                Trusted by thousands of clients nationwide.
                            </p>

                            <button
                                onClick={onFindLawyersClick}
                                className="bg-blue-600 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-lg text-base sm:text-lg font-semibold hover:bg-blue-800 transform hover:scale-105 transition-all duration-200 shadow-lg"
                            >
                                Find a Lawyer Today
                            </button>
                        </div>
                    </div>


                    {/* Features */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-10 sm:mt-12 lg:mt-16">
                        <div className="text-center p-4 sm:p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow">
                            <div className="bg-blue-100 w-14 h-14 sm:w-16 sm:h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Search className="h-6 w-6 sm:h-8 sm:w-8 text-blue-600" />
                            </div>
                            <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-3">Easy Search</h3>
                            <p className="text-gray-600 text-sm sm:text-base">
                                Find lawyers by specialization, location, rating, and consultation fees
                            </p>
                        </div>

                        <div className="text-center p-4 sm:p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow">
                            <div className="bg-teal-100 w-14 h-14 sm:w-16 sm:h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Shield className="h-6 w-6 sm:h-8 sm:w-8 text-teal-600" />
                            </div>
                            <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-3">Verified Professionals</h3>
                            <p className="text-gray-600 text-sm sm:text-base">
                                All lawyers are verified and have proven experience in their practice areas
                            </p>
                        </div>

                        <div className="text-center p-4 sm:p-6 bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow">
                            <div className="bg-amber-100 w-14 h-14 sm:w-16 sm:h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                                <Clock className="h-6 w-6 sm:h-8 sm:w-8 text-amber-600" />
                            </div>
                            <h3 className="text-lg sm:text-xl font-semibold text-gray-800 mb-3">Quick Booking</h3>
                            <p className="text-gray-600 text-sm sm:text-base">
                                Schedule consultations instantly and get legal advice when you need it
                            </p>
                        </div>
                    </div>
                </div>

            </div>

            {/* Clients say */}
            <Testimonials />

        </>
    );
}