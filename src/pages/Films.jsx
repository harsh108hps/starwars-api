import { useEffect, useState } from "react";
import { fetchData } from "../api";
import Card from "../components/Card";


export default function Films() {
const [films, setFilms] = useState([]);


useEffect(() => {
fetchData("films").then((data) => setFilms(data?.results || []));
}, []);


return (
<div className="grid md:grid-cols-3 gap-4">
{films.map((film, idx) => (
<Card key={idx} item={film} index={idx} category="films" />
))}
</div>
);
}