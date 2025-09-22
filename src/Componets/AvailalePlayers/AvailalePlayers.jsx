import React, { use } from 'react';
import userImg from "../../assets/grup.png";
import flag from "../../assets/report-1.png"
const AvailalePlayers = ({playersPromise}) => {
    const plyerData = use(playersPromise)
    console.log(plyerData);
    return (
        <div className='max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-4'>
          {
            plyerData.map(player => <div class="card bg-base-100 shadow-sm p-4">
  <figure>
    <img
      src={player.player_image}
      alt="Shoes" />
  </figure>
  <div class="mt-4">
    <div className='flex'>
        <img src={userImg} alt="" />
        <h2 class="card-title ml-2">{player.player_name}</h2>
    </div>

        <div className='flex justify-between mt-4 border-b-1 border-gray-400 pb-2'>
            <div className='flex items-center gap-2'>
                <img className='object-cover' src={flag} alt="" />
                <span>{player.player_country}</span>
            </div>
            <div>
                <button className='btn'>{player.player_role}</button>
            </div>
        </div>

        <div className='flex justify-between items-center font-bold mt-4'>
            <span>rating</span>
            <span>{player.rating}</span>
        </div>


        <div className='flex justify-between items-center mt-4'>
            <span className='font-bold'>{player.batting_style}</span>
            <span className='btn'>{player.bowling_style}t</span>
        </div>
        <div className='flex justify-between items-center mt-4'>
          <div>
            <span className='font-bold'>Price:$<span>{player.price}</span> </span>
          </div>
            <button className='btn'>Choose Player</button>
        </div>
  </div>
          </div>)
          }
        </div>
    );
};

export default AvailalePlayers;