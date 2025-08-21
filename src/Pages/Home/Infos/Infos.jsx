import React from 'react'
import { FaRegClock } from "react-icons/fa";
import { FaLocationDot } from 'react-icons/fa6';
import { FiPhoneOutgoing } from 'react-icons/fi';

const Infos = () => {
    return (
        <section className='m-10'>
            <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10'>
                <div className="card bg-[#07332F] shadow-xl">
                    <div className="card-body">
                        <h2 className="card-title text-white">
                            <FaRegClock></FaRegClock> Opening Hours
                        </h2>
                        <p className='text-white'>Open 9.00 am to 5.00pm Everyday</p>
                    </div>
                </div>

                <div className="card bg-[#F7A582] shadow-xl">
                    <div className="card-body">
                        <h2 className="card-title text-white">
                            <FaLocationDot></FaLocationDot> Our Location
                        </h2>
                        <p className='text-white'>Dhanmondi 17, Dhaka -1200, Bangladesh</p>
                    </div>
                </div>

                <div className="card bg-[#07332F] shadow-xl">
                    <div className="card-body">
                        <h2 className="card-title text-white">
                            <FiPhoneOutgoing></FiPhoneOutgoing> Contact Us
                        </h2>
                        <p className='text-white'>
                            +88 01750 00 00 00 <br />
                            +88 01750 00 00 00
                        </p>

                    </div>
                </div>


            </div>
        </section>
    );
};

export default Infos;