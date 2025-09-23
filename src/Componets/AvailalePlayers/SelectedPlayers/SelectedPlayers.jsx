import React from 'react';
import SelectedCard from '../../SelectedCard/SelectedCard';

const SelectedPlayers = ({purchasedPlyer,removePlyer}) => {
    console.log(purchasedPlyer);
    return (
    <div className='md:max-w-[1200px] mx-auto mt-5'>
      {
        purchasedPlyer.map(plyer=><SelectedCard removePlyer={removePlyer}  plyer={plyer}></SelectedCard>)
      }
    </div>
  );
};

export default SelectedPlayers;