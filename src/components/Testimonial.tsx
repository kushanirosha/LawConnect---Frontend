import { Star, Quote } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface Testimonial {
    id: number;
    name: string;
    photo: string;
    location: string;
    rating: number;
    review: string;
    lawyerName: string;
    caseType: string;
}

const testimonials: Testimonial[] = [
    {
        id: 1,
        name: "Jennifer Martinez",
        photo: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=400",
        location: "Austin, TX",
        rating: 5,
        review: "Sarah Johnson helped me navigate a complex corporate merger. Her expertise and attention to detail were exceptional. I couldn't have asked for better representation.",
        lawyerName: "Sarah Johnson",
        caseType: "Corporate Law"
    },
    {
        id: 2,
        name: "Mark Thompson",
        photo: "https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg?auto=compress&cs=tinysrgb&w=400",
        location: "Denver, CO",
        rating: 5,
        review: "Michael Chen saved my career and reputation. His criminal defense expertise is unmatched. Professional, responsive, and got me the best possible outcome.",
        lawyerName: "Michael Chen",
        caseType: "Criminal Defense"
    },
    {
        id: 3,
        name: "Amanda Foster",
        photo: "https://images.pexels.com/photos/1043471/pexels-photo-1043471.jpeg?auto=compress&cs=tinysrgb&w=400",
        location: "Portland, OR",
        rating: 5,
        review: "Emily Rodriguez guided me through a difficult divorce with compassion and skill. She fought for my children's best interests and secured a fair settlement.",
        lawyerName: "Emily Rodriguez",
        caseType: "Family Law"
    }
];



export default function Testimonials() {
    const navigate = useNavigate();

    const onRegisterClick = () => {
        navigate('/signup');
    };
    return (
        <section className="pt-32 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Clients Say */}
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                        What Our Clients Say
                    </h2>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        Real stories from clients who found exceptional legal representation
                        through LawConnect.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {testimonials.map((testimonial) => (
                        <div
                            key={testimonial.id}
                            className="bg-gray-50 rounded-2xl p-8 relative hover:shadow-lg transition-shadow duration-300"
                        >
                            <Quote className="absolute top-6 right-6 h-8 w-8 text-blue-200" />

                            <div className="flex items-center mb-6">
                                <img
                                    src={testimonial.photo}
                                    alt={testimonial.name}
                                    className="w-12 h-12 rounded-full object-cover mr-4"
                                />
                                <div>
                                    <h3 className="font-semibold text-gray-900">{testimonial.name}</h3>
                                    <p className="text-sm text-gray-600">{testimonial.location}</p>
                                </div>
                            </div>

                            <div className="flex items-center mb-4">
                                {[...Array(5)].map((_, i) => (
                                    <Star
                                        key={i}
                                        className={`h-5 w-5 ${i < testimonial.rating
                                                ? 'text-yellow-400 fill-current'
                                                : 'text-gray-300'
                                            }`}
                                    />
                                ))}
                            </div>

                            <p className="text-gray-700 mb-6 leading-relaxed">
                                "{testimonial.review}"
                            </p>

                            <div className="border-t border-gray-200 pt-4">
                                <p className="text-sm text-gray-600">
                                    Worked with <span className="font-semibold text-blue-900">{testimonial.lawyerName}</span>
                                </p>
                                <p className="text-sm text-gray-500">{testimonial.caseType}</p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Registeration Section  */}
                <div className="text-center my-20">
                    <div className="bg-blue-50 rounded-2xl p-8 max-w-4xl mx-auto">
                        <h3 className="text-2xl font-bold text-gray-900 mb-4">
                            Ready to Register as a Lawyer?
                        </h3>
                        <p className="text-gray-600 mb-6">
                            Join thousands of lawyers helping clients with their legal needs.
                        </p>
                        <button 
                        onClick={onRegisterClick}
                        className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-800 transition-colors font-semibold">
                            Register as a Lawyer
                        </button>
                    </div>
                </div>
                
            </div>
        </section>
    );
}