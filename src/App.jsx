
import { Suspense } from 'react'
import './App.css'
import Banner from './Components/Banner/Banner'
import Navbar from './Components/Navbar/Navbar'
import Players from './Components/Players/Players'


const fetchPlayer = async () => {
  const res = await fetch('/public/Data/data.json')
  return res.json();
}

function App() {

  const playerPromise = fetchPlayer()
  return (
    <>
      <Navbar></Navbar>
      <Banner></Banner>
      <Suspense fallback={<span className="loading loading-spinner loading-xl"></span>}>
        <Players playerPromise={playerPromise}></Players>

      </Suspense>
    </>
  )
}

export default App
