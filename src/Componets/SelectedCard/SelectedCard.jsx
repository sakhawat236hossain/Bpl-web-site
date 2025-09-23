import React from 'react';

const SelectedCard = ({plyer,removePlyer}) => {
    // console.log(plyer);
    const handelRemove=()=>{
        removePlyer(plyer)
    }
    return (
         <div className='border-2 border-gray-300 mt-5 p-3 flex justify-between items-center rounded-xl'>
        {/* left */}
        <div className="flex items-center gap-2">
          <img src={plyer.player_image} className='w-[50px] h-[50px] rounded-xl' alt="" />
          <div>
            <h3>{plyer.player_name}</h3>
            <h3>{plyer.player_role}</h3>
          </div>
        </div>

        {/* right */}
        <div onClick={handelRemove}>
          <img src="https://i.ibb.co/k24TkSGj/Frame.png" alt="" />
        </div>
      </div>
    );
};

export default SelectedCard;



