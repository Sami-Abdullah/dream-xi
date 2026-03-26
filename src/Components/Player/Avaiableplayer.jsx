

import React from 'react';
import Card from '../../UI/Card';

const Avaiableplayer = ({ players,coins,setCoins }) => {

  return (

      players.map((player) => (
        <Card player={player} coins={coins} setCoins={setCoins}></Card>
  
      ))
  );
};

export default Avaiableplayer;