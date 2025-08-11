import React from 'react';
import useDynamicTitle from '../../Hooks/useDynamicTitle';

const Home = () => {
    useDynamicTitle('Home');

    return (
        <div>
            home
        </div>
    );
};

export default Home;