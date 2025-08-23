import React from 'react';
import servicesImg from '../../../assets/home/doc-aside.webp';
import SingleTab from './SingleTab/SingleTab';

const Services = () => {
    return (
        <div className="my-10 hero min-h-screen">
            <div className="hero-content flex-col lg:flex-row gap-10">
                <img
                    src={servicesImg}
                    className="lg:w-1/2 rounded-lg"
                />
                {/* tabs */}
                <div>
                    <div>
                        <div className='py-6'>
                            <h2 className='text-2xl font-bold text-center lg:text-left'>Our Services</h2>
                            <p className='text-center lg:text-left'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Perspiciatis explicabo totam necessitatibus tenetur nisi ducimus dolore corrupti veritatis non dignissimos illum dolores, sed aperiam, quae itaque possimus error. Et, totam quisquam! Quibusdam.</p>
                        </div>
                        <div className="tabs tabs-border gap-5">
                            <input type="radio" name="my_tabs_2" className="tab" aria-label="Cavity Protection" />
                            <div className="w-full tab-content border-base-300 bg-base-100 p-10">
                                <SingleTab></SingleTab>
                            </div>

                            <input type="radio" name="my_tabs_2" className="tab" aria-label="Cosmetic Density" defaultChecked />
                            <div className="tab-content border-base-300 bg-base-100 p-10">
                                <SingleTab></SingleTab>
                            </div>

                            <input type="radio" name="my_tabs_2" className="tab" aria-label="Oral Surgery" />
                            <div className="tab-content border-base-300 bg-base-100 p-10">
                                <SingleTab></SingleTab>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Services;