import React, { use,useState } from 'react';
import Player from '../Player/Avaiableplayer';
import Avaiableplayer from '../Player/Avaiableplayer';
import Selectedplayer from '../Player/Selectedplayer';




const Players = ({ playerPromise,coins,setCoins }) => {
  const players = use(playerPromise);
  const [selectedType,setselectedType]=useState("available")

  return (

    <div className='container mx-auto'>
      <div className='flex items-center justify-between mb-8'>
        {selectedType==="available"?<h2 className='font-bold text-3xl'>Available Players</h2>:<h2 className='font-bold text-3xl'>Selected</h2>}
        
        <div>
          <button onClick={()=>{setselectedType("available")}}className={`btn ${selectedType==="available"?'btn-primary':''} rounded-r-none rounded-l-xl`}>Available</button>
          <button onClick={()=>{setselectedType("selected")}}className={`btn ${selectedType==="selected"?'btn-primary':''} rounded-l-none rounded-r-xl`}>Selected</button>
        </div>
      </div>

      <div className='grid gird-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3'>
      {selectedType==='available'? <Avaiableplayer players={players} coins={coins} setCoins={setCoins}></Avaiableplayer>:<Selectedplayer></Selectedplayer>}
      </div>


    </div>

  );
};

export default Players;