import { Suspense, useState } from "react";
import "./App.css";
 import { ToastContainer} from 'react-toastify';
import AvailalePlayers from "./Componets/AvailalePlayers/AvailalePlayers";
import SelectedPlayers from "./Componets/AvailalePlayers/SelectedPlayers/SelectedPlayers";
import Navber from "./Componets/Navber/Navber";
import Banner from "./Componets/Bannae/Banner";
import Footer from "./Componets/Footer/Footer";

const fetchPlayers = async () => {
  const res = await fetch("/Player.json");
  return res.json();
};
const playersPromise = fetchPlayers();

function App() {
  const [toggle, setToggle] = useState(true);
  const [availableBalence, setAvailableBalence] = useState(600000);
  const [purchasedPlyer, setPurchasedPlyer] = useState([]); // ✅ Parent state
   const removePlyer = (p) => {
  console.log(p);

  // যেই প্লেয়ারকে remove করা হবে তার ছাড়া নতুন লিস্ট বানাও
  const filterData = purchasedPlyer.filter(
    (ply) => ply.player_name !== p.player_name
  );

  setPurchasedPlyer(filterData);

  // ব্যালেন্স আপডেট করো
  setAvailableBalence(availableBalence + parseInt(p.price));
};



  return (
    <>
      <Navber availableBalence={availableBalence} />
      <div className="max-w-[1200px] mx-auto flex justify-between items-center">
        <h2 className="font-bold text-2xl">{
          toggle===true?"Available Players":`Selected Player (${purchasedPlyer.length}/6)`}</h2>
        <div className="flex">
          <button
            onClick={() => setToggle(true)}
            className={`py-3 px-4 border-2 border-gray-400 rounded-l-2xl border-r-0 ${
              toggle === true ? "bg-[#E7FE29]" : ""
            }`}
          >
            Available
          </button>
          <button
            onClick={() => setToggle(false)}
            className={`py-3 px-4 border-2 border-gray-400 rounded-r-2xl border-l-0 ${
              toggle === false ? "bg-[#E7FE29]" : ""
            }`}
          >
            Selected <span>({purchasedPlyer.length})</span>{" "}
            {/* ✅ selected count */}
          </button>
        </div>
      </div>
      <Banner></Banner>
      {toggle ? (
        <Suspense
          fallback={<span className="loading loading-dots loading-xl"></span>}
        >
          <AvailalePlayers
            availableBalence={availableBalence}
            purchasedPlyer={purchasedPlyer}
            setPurchasedPlyer={setPurchasedPlyer}
            setAvailableBalence={setAvailableBalence}
            playersPromise={playersPromise}
          />
        </Suspense>
      ) : (
        <SelectedPlayers removePlyer={removePlyer} purchasedPlyer={purchasedPlyer} />
        
      )}
      
      <ToastContainer></ToastContainer>
      <Footer></Footer>
    </>
  );
}

export default App;
