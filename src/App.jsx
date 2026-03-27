
import { Suspense, useState } from 'react'
import './App.css'
import Banner from './Components/Banner/Banner'
import Navbar from './Components/Navbar/Navbar'
import Players from './Components/Players/Players'


const fetchPlayer = async () => {
  const res = await fetch('/Data/data.json')
  return res.json();
}


function App() {
  const [coins,setCoins] = useState(100)
  const playerPromise = fetchPlayer()
  return (
    <>
    
      <Navbar coins={coins}></Navbar>
      <Banner></Banner>
      <Suspense fallback={<span className="loading loading-spinner loading-xl"></span>}>
        <Players coins={coins} setCoins={setCoins} playerPromise={playerPromise}></Players>

      </Suspense>
    </>
  )
}

export default App
