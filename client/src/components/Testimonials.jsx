import React from 'react';
import Slider from 'react-slick';
import { Quote, Star } from 'lucide-react';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import './Testimonials.css';

const Testimonials = () => {
    const reviews = [
        {
            id: 1,
            name: "Sophia Martinez",
            role: "Food Critic",
            text: "Lumière is a revelation. The balance of flavors in the Truffle Risotto was perfection. A must-visit for anyone who appreciate fine dining.",
            rating: 5
        },
        {
            id: 2,
            name: "James Wilson",
            role: "Entrepreneur",
            text: "The ambiance is just as impressive as the food. Perfect for business dinners or romantic evenings. The Wagyu steak is legendary.",
            rating: 5
        },
        {
            id: 3,
            name: "Elena Rossi",
            role: "Lifestyle Blogger",
            text: "Everything here feels premium. From the gold-leaf desserts to the impeccable service. Lumière sets a new standard for luxury.",
            rating: 5
        }
    ];

    const settings = {
        dots: true,
        infinite: true,
        speed: 800,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 5000,
        arrows: false,
        pauseOnHover: true
    };

    return (
        <section className="section-padding testimonials-section">
            <div className="container">
                <h3 className="text-gold subtitle text-center">Wall of Love</h3>
                <h2 className="section-title">What Our Guests Say</h2>

                <div className="testimonials-slider">
                    <Slider {...settings}>
                        {reviews.map((review) => (
                            <div key={review.id} className="testimonial-card">
                                <Quote className="quote-icon" />
                                <div className="rating">
                                    {[...Array(review.rating)].map((_, i) => (
                                        <Star key={i} size={16} fill="#D4AF37" color="#D4AF37" />
                                    ))}
                                </div>
                                <p className="review-text">"{review.text}"</p>
                                <div className="reviewer-info">
                                    <h4 className="reviewer-name">{review.name}</h4>
                                    <span className="reviewer-role">{review.role}</span>
                                </div>
                            </div>
                        ))}
                    </Slider>
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
