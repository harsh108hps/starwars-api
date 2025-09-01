import { Routes, Route, Navigate } from "react-router-dom";
import Navbar from "./components/Navbar";
import SearchBar from "./components/SearchBar";
import Films from "./pages/Films";
import FilmDetails from "./pages/FilmDetails";
import People from "./pages/People";
import PeopleDetails from "./pages/PeopleDetails";
import Planets from "./pages/Planets";
import PlanetDetails from "./pages/PlanetDetails";
import Species from "./pages/Species";
import SpeciesDetails from "./pages/SpeciesDetails";
import Vehicles from "./pages/Vehicles";
import VehicleDetails from "./pages/VehicleDetails";
import Starships from "./pages/Starships";
import StarshipDetails from "./pages/StarshipDetails";


function App() {
return (
<div className="min-h-screen bg-gray-900 text-white">
<Navbar />
<div className="p-4">
<SearchBar />
<Routes>
<Route path="/" element={<Navigate to="/films" />} />
<Route path="/films" element={<Films />} />
<Route path="/films/:id" element={<FilmDetails />} />


<Route path="/people" element={<People />} />
<Route path="/people/:id" element={<PeopleDetails />} />


<Route path="/planets" element={<Planets />} />
<Route path="/planets/:id" element={<PlanetDetails />} />


<Route path="/species" element={<Species />} />
<Route path="/species/:id" element={<SpeciesDetails />} />


<Route path="/vehicles" element={<Vehicles />} />
<Route path="/vehicles/:id" element={<VehicleDetails />} />


<Route path="/starships" element={<Starships />} />
<Route path="/starships/:id" element={<StarshipDetails />} />
</Routes>
</div>
</div>
);
}


export default App;