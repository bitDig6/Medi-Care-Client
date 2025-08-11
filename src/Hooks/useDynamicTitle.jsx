import React from 'react';

const useDynamicTitle = (title) => {
    document.title =  `MediHelp | ${title}`
};

export default useDynamicTitle;