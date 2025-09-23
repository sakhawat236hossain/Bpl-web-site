import React from 'react';
import navImg from '../../assets/logo.png';
import dollarImg from '../../assets/Currency.png';

const Navber = ({ availableBalence }) => {
  return (
    <div className="navbar max-w-[1200px] mx-auto">
      <div className="flex-1">
        <a className="text-xl">
          <img className='w-[60px] h-[60px]' src={navImg} alt="" />
        </a>
      </div>
      <div className="flex items-center gap-1">
        <span>{availableBalence}</span>
        <span>Coin</span>
        <img src={dollarImg} alt="" />
      </div>
    </div>
  );
};

export default Navber;
