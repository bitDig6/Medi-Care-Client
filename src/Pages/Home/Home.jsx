import React from 'react';
import useDynamicTitle from '../../Hooks/useDynamicTitle';
import Banner from './Banner/Banner';
import Infos from './Infos/Infos';
import Reviews from './Reviews/Reviews';
import ExpertDoctors from './ExpertDoctors/ExpertDoctors';
import Contact from './Contact/Contact';
import Services from './Services/Services';

const Home = () => {
    useDynamicTitle('Home');

    return (
        <div className='min-h-screen'>
            <Banner></Banner>
            <main className='max-w-screen-xl mx-auto'>
                <Services></Services>
                <Infos></Infos>
                <Reviews></Reviews>
                <ExpertDoctors></ExpertDoctors>
                <Contact></Contact>
            </main>
        </div>
    );
};

export default Home;