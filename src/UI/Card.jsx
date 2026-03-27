import { CircleUserRound, Flag } from 'lucide-react';
import React, { useState } from 'react';

const Card = ({ player, coins, setCoins, selectedPlayer, setSelectedPlayer }) => {
  const [isSelected, setIsSelected] = useState(false)

  const selected = () => {
    const newCoins = coins - player.price
    if (newCoins >= 0) {
      setIsSelected(true)
      setCoins(coins - player.price)
      alert(`you bougth ${player.playerName}`)
      setSelectedPlayer([...selectedPlayer,player])
    } else {
      alert("you are poor")
      setIsSelected(false)
    }
  }
  return (
    <div className="card bg-base-100 shadow-2xl">
      <figure className="px-10 pt-10">
        <img
          src={player.playerImg}
          alt="player"
          className="rounded-xl" />
      </figure>
      <div className="card-body px-11">
        <h2 className="card-title"><CircleUserRound></CircleUserRound>{player.playerName}</h2>

        <div className='flex justify-between items-center'>
          <h2 className='font-semibold flex gap-2 items-center'><Flag></Flag> {player.playerCountry}</h2>
          <h2 className='font-semibold'>{player.playerType}</h2>
        </div>
        <div className="divider"></div>
        <h2 className='font-semibold'>Rating: {player.rating}</h2>
        <div className='flex items-center justify-between'>
          <span className='font-semibold'>{player.battingStyle}</span>
          <span className='font-semibold'>{player.bowlingStyle}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className='font-semibold'>Price:{player.price}</span>
          <button disabled={isSelected} onClick={selected} className="btn">{isSelected ? "Selected" : "Choose Player"}</button>
        </div>
      </div>
    </div>
  );
};

export default Card;