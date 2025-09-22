
import { Suspense } from 'react';
import './App.css'

import AvailalePlayers from './Componets/AvailalePlayers/AvailalePlayers';
import SelectedPlayers from './Componets/AvailalePlayers/SelectedPlayers/SelectedPlayers';
import Navber from './Componets/Navber/Navber';

const fetchPlayers = async() => {
  const res = await fetch("/Player.json")
  return res.json()
};

function App() {
const playersPromise = fetchPlayers()

  return (
    <>
 
<Navber></Navber>
<div className='max-w-[1200px] mx-auto flex justify-between items-center'>
<h2 className='font-bold text-2xl'>Available Players</h2>
<div className='flex'>
  <button className='py-3 px-4 border-2 border-gray-400 rounded-l-2xl border-r-0 bg-[#E7FE29]'>Available</button>
  <button className='py-3 px-4 border-2 border-gray-400 rounded-r-2xl border-l-0'>Selected <span>(0)</span></button>
</div>
</div>
<Suspense fallback={<span className="loading loading-dots loading-xl"></span>}>
  <AvailalePlayers playersPromise={playersPromise}></AvailalePlayers>

</Suspense>

<SelectedPlayers>

</SelectedPlayers>
    </>
  )
}

export default App
