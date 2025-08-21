import React from 'react';
import { FaLocationDot } from 'react-icons/fa6';
import { FiPhoneOutgoing } from 'react-icons/fi';

const Contact = () => {

    return (
            <section className="hero bg-[#07332F] min-h-screen md:p-10 mb-10 rounded-md">
                <div className="hero-content flex-col lg:flex-row">
                    <div className="text-center lg:text-left">
                        <h1 className="text-5xl font-bold text-white">Contact With Us</h1>
                        <p className="py-6 text-white">
                            Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inve ntore veritatis et quasi.
                        </p>
                        <div className='flex justify-center md:justify-start items-center gap-5 pb-6 text-white'>
                            <FiPhoneOutgoing></FiPhoneOutgoing> +88 01750 14 14 14
                        </div>
                        <div className='text-white flex justify-center md:justify-start items-center gap-5'>
                            <FaLocationDot></FaLocationDot> Dhanmondi, Dhaka, Bangladesh
                        </div>
                    </div>
                    {/* contact form */}
                    <div className="card w-full">
                        <div className="card-body">
                            <fieldset className="grid grid-cols-2 gap-5 fieldset">
                                <input type="text" className="input" placeholder="Name" />
                                
                                <input type="email" className="input" placeholder="Email" />
                                
                                <input type="text" className="input" placeholder="Mobile Number" />
                              
                                <input type="text" className="input" placeholder="Doctor Name" />

                               <input type="date" className='input'/>

                               <input type="time" className='input'/>
                                
                                <button className="btn btn-neutral bg-[#F7A582] mt-4 col-span-2">Book Now</button>
                            </fieldset>
                        </div>
                    </div>
                </div>
            </section>
    );
};

export default Contact;