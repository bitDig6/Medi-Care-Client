import React from 'react';

const SingleTab = () => {
    return (
        <div className="card bg-base-100">
            <figure>
                <img
                    src="https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"
                    alt="Shoes" className='w-96'/>
            </figure>
            <div className="card-body">
                <h2 className="card-title">Electro  Gastrology Therapy</h2>
                <p className='mb-2'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Voluptatem, facilis. <br /> Lorem ipsum dolor sit, amet consectetur adipisicing elit. Rerum laudantium, nulla architecto placeat repellendus dignissimos voluptatum et velit voluptas tempore.</p>
                <div className="card-actions">
                    <button className="btn btn-outline border-[#F7A582] text-[#F7A582]">More Details</button>
                </div>
            </div>
        </div>
    );
};

export default SingleTab;