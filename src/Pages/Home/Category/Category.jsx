import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/pagination';

import slide1 from '../../../assets/slide1.jpg'
import slide2 from '../../../assets/slide2.jpg'
import slide3 from '../../../assets/slide3.jpg'
import slide4 from '../../../assets/slide4.jpg'
import slide5 from '../../../assets/slide5.jpg'
import SectionTitle from '../../../components/SectionTitle/SectionTitle';


const Category = () => {
    return (
        <section>
            <SectionTitle
                subtitle="From 9am to 10pm"
                title="Order Online" />
            <Swiper
                modules={[Pagination]}
                pagination={{ clickable: true }}
                // centeredSlides={true}
                spaceBetween={30}
                slidesPerView={4}
                onSlideChange={() => console.log('slide change')}
                onSwiper={(swiper) => console.log(swiper)}
                className='mb-24 mt-10'
            >
                <SwiperSlide>
                    <img src={slide1} />
                    <h3 className="text-3xl text-center text-white -mt-17">SALAD</h3 >
                </SwiperSlide>
                <SwiperSlide>


                    <img src={slide2} />
                    <h3 className="text-3xl text-center text-white -mt-17">PIZZA</h3 >

                </SwiperSlide>
                <SwiperSlide>


                    <img src={slide3} />
                    <h3 className="text-3xl text-center text-white -mt-17">PAYESH</h3 >

                </SwiperSlide>
                <SwiperSlide>


                    <img src={slide4} />
                    <h3 className="text-3xl text-center text-white -mt-17">CAKE</h3 >

                </SwiperSlide>
                <SwiperSlide>


                    <img src={slide5} />
                    <h3 className="text-3xl text-center text-white -mt-17">MEXICAN</h3 >

                </SwiperSlide>
            </Swiper>
        </section>
    );
};

export default Category;