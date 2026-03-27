import { Trash2 } from 'lucide-react';
import React from 'react';

const Linecard = ({player,selectedPlayer,setSelectedPlayer}) => {

  const deletePlayer =(player)=>{
    const filtered = selectedPlayer.filter((tempPlayer)=>tempPlayer.playerName!=player.playerName)
    setSelectedPlayer(filtered);
  }
  return (
    <div className="card w-full bg-base-100 shadow-xl mb-5 px-3 py-1.5">

      <div className="card-body flex-row items-center justify-between">
        <div>
          <h2 className="card-title font-bold">{player.playerName}</h2>
          <p className='font-semibold'>Price: {player.price}</p>
        </div>
        <div className="">
          <button className="btn text-red-500" onClick={()=>{deletePlayer(player)}}><Trash2 /></button>
        </div>
      </div>
    </div>
  );
};

export default Linecard;