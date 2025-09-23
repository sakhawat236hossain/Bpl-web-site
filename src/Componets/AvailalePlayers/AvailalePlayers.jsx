import React, { use } from 'react';
import PlyerCard from '../PlyerCatd/PlyerCard';

const AvailalePlayers = ({
  playersPromise,
  setAvailableBalence,
  availableBalence,
  purchasedPlyer,
  setPurchasedPlyer
}) => {
  const plyerData = use(playersPromise);

  return (
    <div className='max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-4'>
      {plyerData.map(player => (
        <PlyerCard
          key={player.id}
          purchasedPlyer={purchasedPlyer}
          setPurchasedPlyer={setPurchasedPlyer}
          availableBalence={availableBalence}
          setAvailableBalence={setAvailableBalence}
          player={player}
        />
      ))}
    </div>
  );
};

export default AvailalePlayers;
