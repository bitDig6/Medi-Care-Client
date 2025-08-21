import React from 'react';
import banner1 from '../../../assets/banner/banner-1.webp';
import banner2 from '../../../assets/banner/banner-2.jpg';
import banner3 from '../../../assets/banner/banner-3.webp';
import '../Banner/Banner.css';

const Banner = () => {
    return (
        <div className="hero bg-[#07332F] min-h-screen py-10 md:pt-20">
            <div className="hero-content flex-col-reverse lg:flex-row-reverse gap-5">
                <div className='flex-1 grid grid-cols-2 gap-5'>
                    <img className='banner-img' src={banner1} alt="banner-image-1" />
                    <img className='banner-img' src={banner2} alt="banner-image-2" />
                    <img className='banner-img md:ml-32' src={banner3} alt="banner-image-3" />
                </div>

                <div className='flex-1 text-center md:text-left'>
                    <h1 className="text-5xl font-bold text-white">Your Best Medical Help Center</h1>
                    <p className="py-6 text-white">
                        Provident cupiditate voluptatem et in. Quaerat fugiat ut assumenda excepturi exercitationem
                        quasi. In deleniti eaque aut repudiandae et a id nisi.
                    </p>
                    <button className="btn btn-primary bg-[#F7A582]">All Services</button>
                </div>
            </div>
        </div>
    );
};

export default Banner;