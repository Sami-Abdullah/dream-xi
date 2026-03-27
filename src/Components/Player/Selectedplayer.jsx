import React from 'react';
import Linecard from '../../UI/Linecard';

const Selectedplayer = ({selectedPlayer,setSelectedPlayer}) => {
  console.log(selectedPlayer);
  console.log(Array.isArray(selectedPlayer));
  return (
    <>
      {
        selectedPlayer.map((player,index)=>(
        <Linecard 
          key={index} 
          player={player} 
          selectedPlayer={selectedPlayer}
          setSelectedPlayer={setSelectedPlayer}
        ></Linecard>))
      }
    </>
  );
};

export default Selectedplayer;