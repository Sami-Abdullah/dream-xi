

import React from 'react';
import Card from '../../UI/Card';

const Avaiableplayer = ({ players, coins, setCoins, selectedPlayer, setSelectedPlayer }) => {

  return (

    <div className='grid gird-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3'>
      {players.map((player, index) => (
        <Card
          key={index}
          player={player}
          coins={coins}
          setCoins={setCoins}
          selectedPlayer={selectedPlayer}
          setSelectedPlayer={setSelectedPlayer}
        ></Card>

      ))}
    </div>
  );
};

export default Avaiableplayer;