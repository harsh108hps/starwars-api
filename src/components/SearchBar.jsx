import { useState, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";


export default function SearchBar() {
const [query, setQuery] = useState("");
const [results, setResults] = useState([]);
const location = useLocation();
const navigate = useNavigate();


const category = location.pathname.split("/")[1] || "films";


useEffect(() => {
if (!query) {
setResults([]);
return;
}


const delayDebounce = setTimeout(() => {
axios
.get(`https://swapi.info/api/${category}?search=${query}`)
.then((res) => setResults(res.data.results || []))
.catch(() => setResults([]));
}, 500);


return () => clearTimeout(delayDebounce);
}, [query, category]);


return (
<div className="mb-4 relative">
<input
type="text"
value={query}
onChange={(e) => setQuery(e.target.value)}
placeholder={`Search ${category}...`}
className="w-full p-2 rounded bg-gray-700 text-white"
/>
{results.length > 0 && (
<ul className="absolute bg-gray-800 w-full mt-1 rounded shadow-lg z-10">
{results.map((item, idx) => (
<li
key={idx}
className="p-2 hover:bg-gray-600 cursor-pointer"
onClick={() => navigate(`/${category}/${idx + 1}`)}
>
{item.title || item.name}
</li>
))}
</ul>
)}
</div>
);
}