import { CircleUserRound, Flag } from 'lucide-react';
import React from 'react';

const Player = ({ playerData }) => {
  return (
    <div >
      <div className="card bg-base-100 w-96 shadow-sm">
        <figure className="px-10 pt-10">
          <img
            src={playerData.playerImg}
            alt="player"
            className="rounded-xl" />
        </figure>
        <div className="card-body">
          <h2 className="card-title"><CircleUserRound></CircleUserRound>{playerData.playerName}</h2>
          <h2 className='flex gap-2'><Flag></Flag> {playerData.playerCountry}</h2>
          <p>A card component has a figure, a body part, and inside body there are title and actions parts</p>
          <div className="card-actions">
            <button className="btn btn-primary">Buy Now</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Player;