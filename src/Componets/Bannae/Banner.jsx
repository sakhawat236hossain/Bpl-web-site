import React from 'react';
import BgImg from '../../assets/bg-shadow.png';
import manner from '../../assets/Banner-main.png';

const Banner = () => {
  return (
    <div 
      className="max-w-[1200px] mx-auto mt-5 h-[400px] bg-cover bg-center rounded-xl text-center items-center"
      style={{ backgroundImage: `url(${BgImg})` }}
    >
      {/* foreground image */}
      <img src={manner} alt="Banner" className="h-[200PX] w-[250PX] mx-auto" />

    <div>
        <h1 className='text-[30px] font-bold'>Assemble Your Ultimate Dream 11 Cricket Team</h1>
      <h3 className='text-gray-400 mt-2'>Beyond Boundaries Beyond Limits</h3>
    </div>
      <button className="btn btn-warning mt-2">Claim Free Credit</button>
    </div>
  );
};

export default Banner;
