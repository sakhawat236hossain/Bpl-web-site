import React, { useState } from "react";
import userImg from "../../assets/grup.png";
import flag from "../../assets/report-1.png";
import { toast } from "react-toastify";

const PlyerCard = ({
  player,
  setAvailableBalence,
  availableBalence,
  purchasedPlyer,
  setPurchasedPlyer,
}) => {
  const [isSelected, setIsSelected] = useState(false);

  const handelSelect = (playerData) => {
    const playerPrice = parseInt(playerData.price);

    if (availableBalence < playerPrice) {
      toast("Not enough balance");
      return;
    }
   if(purchasedPlyer.length === 6){
    toast("6 players selected")
    return
   }
    setIsSelected(true);
    setAvailableBalence(availableBalence - playerPrice);
    setPurchasedPlyer([...purchasedPlyer, playerData]);
    toast("player selected")
  };

  return (
    <div className="card bg-base-100 shadow-sm p-4">
      <figure>
        <img src={player.player_image} alt={player.player_name} />
      </figure>
      <div className="mt-4">
        <div className="flex items-center gap-2">
          <img src={userImg} alt="" />
          <h2 className="card-title ml-2">{player.player_name}</h2>
        </div>

        <div className="flex justify-between mt-4 border-b border-gray-400 pb-2">
          <div className="flex items-center gap-2">
            <img className="object-cover" src={flag} alt="" />
            <span>{player.player_country}</span>
          </div>
          <div>
            <button className="btn">{player.player_role}</button>
          </div>
        </div>

        <div className="flex justify-between items-center font-bold mt-4">
          <span>Rating</span>
          <span>{player.rating}</span>
        </div>

        <div className="flex justify-between items-center mt-4">
          <span className="font-bold">{player.batting_style}</span>
          <span className="btn">{player.bowling_style}</span>
        </div>

        <div className="flex justify-between items-center mt-4">
          <div>
            <span className="font-bold">
              Price: $<span>{player.price}</span>
            </span>
          </div>
          <button
            disabled={isSelected}
            onClick={() => handelSelect(player)}
            className="btn"
          >
            {isSelected ? "Selected" : "Choose player"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default PlyerCard;
