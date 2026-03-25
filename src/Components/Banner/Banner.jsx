import React from 'react';
import background from '../../assets/bg-shadow.png'
import main from '../../assets/banner-main.png'
const Banner = () => {
  return (
    <div
      className="bg-cover bg-center py-16 px-64 container mx-auto text-center space-y-3 rounded-xl mb-12"
      style={{ backgroundImage: `url(${background})` }}
    >
      <img src={main} alt="" className='mx-auto'/>
      <h3 className='text-4xl font-bold '> Assemble Your Ultimate Dream 11 Cricket Team</h3>
      <h3 className='text-xl '>Beyond Boundaries Beyond Limits</h3>
      <button className='btn btn-primary'>Claim Free Credit</button>
    </div>
  );
};

export default Banner;