import React, { use,useState } from 'react';
import Player from '../Player/Avaiableplayer';
import Avaiableplayer from '../Player/Avaiableplayer';




const Players = ({ playerPromise }) => {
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


      {selectedType==='available'? <Avaiableplayer players={players}></Avaiableplayer>:<div>selected</div>}


    </div>

  );
};

export default Players;