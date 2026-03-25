import React, { use } from 'react';
import Player from '../Player/Player';



const Players = ({ playerPromise }) => {
  const datas = use(playerPromise);
  console.log(datas)
  return (
    <div className='container mx-auto'>
      <div className=''>

      </div>
      {datas.map((playerData, index) => (
        <Player key={index} playerData={playerData}></Player>
      ))}
    </div>
  );
};

export default Players;