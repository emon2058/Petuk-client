import { useState, useEffect } from "react";
import SectionTitle from "../../../components/SectionTitle/SectionTitle";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import { Rating } from '@smastrom/react-rating'
import '@smastrom/react-rating/style.css'

const Testimonial = () => {
    const [reviews, setReviews] = useState([]);
    useEffect(() => {
        fetch('http://localhost:5000/reviews')
            .then(res => res.json())
            .then(data => setReviews(data))
    }, [])
    return (
        <section>
            <SectionTitle subtitle="What Our Client Say" title="Testimonials"></SectionTitle>
            <Swiper
                slidesPerView={1}
                loop={true}
                navigation={true}
                modules={[Navigation]}
                className="mySwiper"
            >
                {reviews.map(review => <SwiperSlide key={review._id}>
                    <div className="flex flex-col items-center mx-16">
                        <Rating
                            style={{ maxWidth: 200 }}
                            value={review.rating}
                            readOnly
                        />
                        <p className="py-6">{review.details}</p>
                        <p className="text-2xl text-purple pb-4 text-warning-content">{review.name}</p>
                    </div>
                </SwiperSlide>
                )}
            </Swiper>
        </section>
    );
};

export default Testimonial;