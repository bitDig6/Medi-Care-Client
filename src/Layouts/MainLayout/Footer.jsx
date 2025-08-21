import React from 'react';
import logo from '../../assets/header/medi-care-logo.svg';

const Footer = () => {
    return (
        <div className='bg-[#F3F3F3] text-black'>
            <footer className="footer sm:footer-horizontal items-center p-10">
                <aside>
                    <div className='flex items-center gap-2'>
                        <img className='w-20' src={logo} alt="website logo" />
                        <p className='text-4xl font-bold'>MediHelp</p>
                    </div>
                    <p className=''>
                        Lorem ipsum dolor, sit amet consectetur adipisicing elit. <br />Fugit quasi minima a repudiandae facilis ipsum? <br />Est totam non soluta, <br />sint ducimus amet laboriosam, mollitia pariatur facere fugiat, <br />odio voluptates eaque.                       
                    </p>
                    <button className='btn btn-outline border-[#F7A582] text-[#F7A582] hover:bg-pink-200 font-bold hover:text-black'>Appointment</button>
                </aside>
                <nav>
                    <h6 className="footer-title">Services</h6>
                    <a className="link link-hover">Branding</a>
                    <a className="link link-hover">Design</a>
                    <a className="link link-hover">Marketing</a>
                    <a className="link link-hover">Advertisement</a>
                </nav>
                <nav>
                    <h6 className="footer-title">Company</h6>
                    <a className="link link-hover">About us</a>
                    <a className="link link-hover">Contact</a>
                    <a className="link link-hover">Jobs</a>
                    <a className="link link-hover">Press kit</a>
                </nav>
                <nav>
                    <h6 className="footer-title">Legal</h6>
                    <a className="link link-hover">Terms of use</a>
                    <a className="link link-hover">Privacy policy</a>
                    <a className="link link-hover">Cookie policy</a>
                </nav>
            </footer>
            <div className='w-3/5 mx-auto divider'></div>
            <footer className="footer sm:footer-horizontal footer-center p-4">
                <aside>
                    <p>Copyright © {new Date().getFullYear()} - All right reserved by ACME Industries Ltd</p>
                </aside>
            </footer>
        </div>
    );
};

export default Footer;